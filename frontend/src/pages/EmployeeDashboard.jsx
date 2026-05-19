import {
  CheckCircleOutlined as CheckCircleOutline,
  PlayCircleOutlined as PlayCircleOutline,
  SendOutlined,
  Assignment as TaskIcon,
} from '@mui/icons-material'
import {
  Alert,
  Box,
  Button,
  Card,
  CardActions,
  CardContent,
  Chip,
  Container,
  Grid,
  Stack,
  TextField,
  Typography,
} from '@mui/material'
import { useCallback, useEffect, useState } from 'react'
import api from '../api'
import { useAuth } from '../context/authContext'

export default function EmployeeDashboard() {
  const { user } = useAuth()
  const [tasks, setTasks] = useState([])
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)
  const [updateDrafts, setUpdateDrafts] = useState({})
  const [sendingUpdates, setSendingUpdates] = useState({})

  const statusConfig = {
    pending: { label: 'Pending', color: 'warning' },
    in_progress: { label: 'In Progress', color: 'info' },
    completed: { label: 'Completed', color: 'success' },
  }

  const getStatusMeta = (status) =>
    statusConfig[status] || { label: status || 'Unknown', color: 'default' }

  const loadTasks = useCallback(async () => {
    setLoading(true)
    try {
      const response = await api.get(`/api/my-tasks/${user.id}`)
      setTasks(response.data)
    } catch (err) {
      setError(err?.response?.data?.message || 'Failed to load tasks.')
    } finally {
      setLoading(false)
    }
  }, [user])

  useEffect(() => {
    if (user?.id) {
      loadTasks()
    }
  }, [user, loadTasks])

  const updateStatus = async (taskId, status) => {
    try {
      const response = await api.patch(`/api/tasks/${taskId}/status`, { status })
      setTasks((prev) => prev.map((task) => (task.id === taskId ? response.data : task)))
    } catch (err) {
      setError(err?.response?.data?.message || 'Failed to update status.')
    }
  }

  const sendTaskUpdate = async (taskId) => {
    const message = (updateDrafts[taskId] || '').trim()

    if (!message) {
      return
    }

    setSendingUpdates((prev) => ({ ...prev, [taskId]: true }))

    try {
      const response = await api.post(`/api/tasks/${taskId}/updates`, { message })
      setTasks((prev) => prev.map((task) => (task.id === taskId ? response.data : task)))
      setUpdateDrafts((prev) => ({ ...prev, [taskId]: '' }))
    } catch (err) {
      setError(err?.response?.data?.message || 'Failed to send update.')
    } finally {
      setSendingUpdates((prev) => ({ ...prev, [taskId]: false }))
    }
  }

  return (
    <Container maxWidth="lg" sx={{ py: { xs: 4, md: 8 } }}>
      <Stack spacing={4}>
        <Stack spacing={1}>
          <Typography variant="h3" sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
            <TaskIcon fontSize="large" color="primary" /> My Work
          </Typography>
          <Typography variant="body1" color="text.secondary" sx={{ maxWidth: 600 }}>
            Track your tasks and update progress with one click. Stay on top of your responsibilities.
          </Typography>
        </Stack>

        {error ? <Alert severity="error">{error}</Alert> : null}

        {loading ? (
          <Typography color="text.secondary">Loading tasks...</Typography>
        ) : tasks.length ? (
          <Grid container spacing={3}>
            {tasks.map((task) => {
              const statusMeta = getStatusMeta(task.status)
              return (
                <Grid size={{ xs: 12, sm: 6, md: 4 }} key={task.id}>
                  <Card
                    sx={{
                      height: '100%',
                      display: 'flex',
                      flexDirection: 'column',
                      position: 'relative',
                      overflow: 'hidden',
                    }}
                  >
                    <Box
                      sx={{
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        right: 0,
                        height: 4,
                        bgcolor: `${statusMeta.color}.main`,
                      }}
                    />
                    <CardContent sx={{ flexGrow: 1, pt: 3 }}>
                      <Stack spacing={2}>
                        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                          <Chip
                            label={statusMeta.label}
                            color={statusMeta.color}
                            size="small"
                            sx={{ fontWeight: 600, letterSpacing: 0.5 }}
                          />
                        </Box>
                        <Stack spacing={1}>
                          <Typography variant="h6" sx={{ lineHeight: 1.3 }}>
                            {task.title}
                          </Typography>
                          <Typography variant="body2" color="text.secondary">
                            {task.description || 'No description provided.'}
                          </Typography>
                        </Stack>
                        {task.status === 'in_progress' && (
                          <Stack spacing={1.5}>
                            <Typography variant="subtitle2">Task updates to admin</Typography>
                            <Stack spacing={1}>
                              {(task.updates || []).map((update) => (
                                <Box
                                  key={update.id}
                                  sx={{
                                    p: 1.25,
                                    border: 1,
                                    borderColor: 'divider',
                                    borderRadius: 1.5,
                                    bgcolor: 'background.default',
                                  }}
                                >
                                  <Typography variant="caption" color="text.secondary">
                                    {update.user?.name || 'You'}
                                  </Typography>
                                  <Typography variant="body2">{update.message}</Typography>
                                </Box>
                              ))}
                            </Stack>
                            <TextField
                              size="small"
                              fullWidth
                              multiline
                              minRows={2}
                              label="Write progress update"
                              value={updateDrafts[task.id] || ''}
                              onChange={(event) =>
                                setUpdateDrafts((prev) => ({
                                  ...prev,
                                  [task.id]: event.target.value,
                                }))
                              }
                            />
                            <Button
                              variant="outlined"
                              color="info"
                              fullWidth
                              onClick={() => sendTaskUpdate(task.id)}
                              disabled={sendingUpdates[task.id] || !(updateDrafts[task.id] || '').trim()}
                              startIcon={<SendOutlined />}
                            >
                              Send Update
                            </Button>
                          </Stack>
                        )}
                      </Stack>
                    </CardContent>
                    <CardActions sx={{ p: 2, pt: 0 }}>
                      <Stack direction="row" spacing={1.5} width="100%">
                        {task.status === 'pending' && (
                          <Button
                            variant="contained"
                            color="info"
                            fullWidth
                            startIcon={<PlayCircleOutline />}
                            onClick={() => updateStatus(task.id, 'in_progress')}
                          >
                            Start Task
                          </Button>
                        )}
                        {task.status === 'in_progress' && (
                          <Button
                            variant="contained"
                            color="success"
                            fullWidth
                            startIcon={<CheckCircleOutline />}
                            onClick={() => updateStatus(task.id, 'completed')}
                          >
                            Complete
                          </Button>
                        )}
                        {task.status === 'completed' && (
                          <Button
                            variant="outlined"
                            color="success"
                            fullWidth
                            disabled
                            startIcon={<CheckCircleOutline />}
                          >
                            Done
                          </Button>
                        )}
                      </Stack>
                    </CardActions>
                  </Card>
                </Grid>
              )
            })}
          </Grid>
        ) : (
            <Card sx={{ p: 6, textAlign: 'center', bgcolor: 'transparent', borderStyle: 'dashed' }}>
              <TaskIcon sx={{ fontSize: 64, color: 'text.secondary', mb: 2, opacity: 0.5 }} />
              <Typography variant="h6" color="text.secondary">
                No tasks assigned yet.
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                Take a break, you're all caught up!
              </Typography>
            </Card>
        )}
      </Stack>
    </Container>
  )
}
