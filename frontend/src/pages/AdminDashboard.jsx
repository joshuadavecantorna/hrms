import {
  AddCircleOutlined as AddCircleOutline,
  Assignment as TaskIcon,
  Group as GroupIcon,
  PeopleAltOutlined,
  CheckCircleOutlined as CheckCircleOutline,
  PendingActions,
} from '@mui/icons-material'
import {
  Alert,
  Avatar,
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Container,
  Divider,
  FormControl,
  Grid,
  InputLabel,
  MenuItem,
  Paper,
  Select,
  Stack,
  TextField,
  Typography,
} from '@mui/material'
import { useCallback, useEffect, useState } from 'react'
import api from '../api'

export default function AdminDashboard() {
  const [tasks, setTasks] = useState([])
  const [users, setUsers] = useState([])
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [selectedUsers, setSelectedUsers] = useState([])
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)

  const statusConfig = {
    pending: { label: 'Pending', color: 'warning', icon: <PendingActions fontSize="small" /> },
    in_progress: { label: 'In Progress', color: 'info', icon: <PendingActions fontSize="small" /> },
    completed: { label: 'Completed', color: 'success', icon: <CheckCircleOutline fontSize="small" /> },
  }

  const getStatusMeta = (status) =>
    statusConfig[status] || { label: status || 'Unknown', color: 'default' }

  const loadData = useCallback(async () => {
    setLoading(true)
    try {
      const [tasksResponse, usersResponse] = await Promise.all([
        api.get('/api/tasks'),
        api.get('/api/users'),
      ])
      setTasks(tasksResponse.data)
      setUsers(usersResponse.data)
    } catch (err) {
      setError(err?.response?.data?.message || 'Failed to load data.')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    loadData()
  }, [loadData])

  const handleCreateTask = async (event) => {
    event.preventDefault()
    setError('')
    try {
      const response = await api.post('/api/tasks', {
        title,
        description,
        user_ids: selectedUsers,
      })
      setTasks((prev) => [response.data, ...prev])
      setTitle('')
      setDescription('')
      setSelectedUsers([])
    } catch (err) {
      setError(err?.response?.data?.message || 'Task creation failed.')
    }
  }

  return (
    <Container maxWidth="xl" sx={{ py: { xs: 4, md: 6 } }}>
      <Stack spacing={4}>
        <Stack spacing={1} direction={{ xs: 'column', md: 'row' }} justifyContent="space-between" alignItems={{ xs: 'flex-start', md: 'flex-end' }}>
          <Box>
            <Typography variant="h3" sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 1 }}>
              <TaskIcon fontSize="large" color="primary" /> Admin Portal
            </Typography>
            <Typography variant="body1" color="text.secondary">
              Create tasks, assign work, and monitor your team's progress.
            </Typography>
          </Box>
          <Box sx={{ display: 'flex', gap: 2 }}>
            <Paper sx={{ px: 3, py: 1.5, textAlign: 'center', borderRadius: 3, bgcolor: 'background.paper' }}>
              <Typography variant="h5" color="primary.main">{tasks.length}</Typography>
              <Typography variant="caption" color="text.secondary" sx={{ textTransform: 'uppercase', letterSpacing: 1 }}>Tasks</Typography>
            </Paper>
            <Paper sx={{ px: 3, py: 1.5, textAlign: 'center', borderRadius: 3, bgcolor: 'background.paper' }}>
              <Typography variant="h5" color="secondary.main">{users.length}</Typography>
              <Typography variant="caption" color="text.secondary" sx={{ textTransform: 'uppercase', letterSpacing: 1 }}>Employees</Typography>
            </Paper>
          </Box>
        </Stack>

        {error ? <Alert severity="error">{error}</Alert> : null}

        <Grid container spacing={4}>
          <Grid size={{ xs: 12, lg: 4 }}>
            <Stack spacing={4}>
              <Paper sx={{ p: { xs: 3, md: 4 } }}>
                <Stack spacing={3}>
                  <Typography variant="h5" sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <AddCircleOutline color="primary" /> Create Task
                  </Typography>
                  <Divider sx={{ opacity: 0.5 }} />
                  <form onSubmit={handleCreateTask}>
                    <Stack spacing={3}>
                      <TextField
                        label="Task Title"
                        value={title}
                        onChange={(event) => setTitle(event.target.value)}
                        required
                        fullWidth
                        variant="outlined"
                      />
                      <TextField
                        label="Description"
                        value={description}
                        onChange={(event) => setDescription(event.target.value)}
                        multiline
                        minRows={3}
                        fullWidth
                      />
                      <FormControl fullWidth>
                        <InputLabel id="users-label">Assign Employees</InputLabel>
                        <Select
                          labelId="users-label"
                          multiple
                          value={selectedUsers}
                          label="Assign Employees"
                          onChange={(event) => setSelectedUsers(event.target.value)}
                          renderValue={(selected) => (
                            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
                              {selected.map((id) => {
                                const user = users.find((item) => item.id === id)
                                return (
                                  <Chip
                                    key={id}
                                    avatar={<Avatar>{user?.name.charAt(0)}</Avatar>}
                                    label={user?.name || id}
                                    size="small"
                                    color="primary"
                                    variant="outlined"
                                  />
                                )
                              })}
                            </Box>
                          )}
                        >
                          {users.map((user) => (
                            <MenuItem key={user.id} value={user.id}>
                              {user.name} ({user.email})
                            </MenuItem>
                          ))}
                        </Select>
                      </FormControl>
                      <Button
                        variant="contained"
                        size="large"
                        type="submit"
                        disabled={!selectedUsers.length}
                        startIcon={<AddCircleOutline />}
                      >
                        Publish Task
                      </Button>
                    </Stack>
                  </form>
                </Stack>
              </Paper>

              <Paper sx={{ p: { xs: 3, md: 4 } }}>
                <Stack spacing={3}>
                  <Typography variant="h5" sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <GroupIcon color="secondary" /> Team Directory
                  </Typography>
                  <Divider sx={{ opacity: 0.5 }} />
                  {users.length ? (
                    <Stack spacing={2}>
                      {users.map((user) => (
                        <Box key={user.id} sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                          <Avatar sx={{ bgcolor: 'secondary.main', width: 40, height: 40 }}>
                            {user.name.charAt(0)}
                          </Avatar>
                          <Box>
                            <Typography variant="subtitle2">{user.name}</Typography>
                            <Typography variant="caption" color="text.secondary">{user.email}</Typography>
                          </Box>
                        </Box>
                      ))}
                    </Stack>
                  ) : (
                    <Typography color="text.secondary">No employees registered yet.</Typography>
                  )}
                </Stack>
              </Paper>
            </Stack>
          </Grid>

          <Grid size={{ xs: 12, lg: 8 }}>
            <Paper sx={{ p: { xs: 3, md: 4 }, height: '100%' }}>
              <Stack spacing={3}>
                <Stack direction="row" spacing={2} alignItems="center" justifyContent="space-between">
                  <Typography variant="h5" sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <TaskIcon color="primary" /> Task Board
                  </Typography>
                </Stack>
                <Divider sx={{ opacity: 0.5 }} />
                
                {loading ? (
                  <Typography color="text.secondary">Loading tasks...</Typography>
                ) : tasks.length ? (
                  <Grid container spacing={3}>
                    {tasks.map((task) => {
                      const statusMeta = getStatusMeta(task.status)
                      return (
                        <Grid size={{ xs: 12, md: 6 }} key={task.id}>
                          <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
                            <CardContent sx={{ flexGrow: 1 }}>
                              <Stack spacing={2}>
                                <Stack direction="row" justifyContent="space-between" alignItems="flex-start">
                                  <Typography variant="h6" sx={{ lineHeight: 1.3 }}>{task.title}</Typography>
                                  <Chip
                                    label={statusMeta.label}
                                    color={statusMeta.color}
                                    size="small"
                                    icon={statusMeta.icon}
                                    sx={{ fontWeight: 600, px: 1 }}
                                  />
                                </Stack>
                                <Typography variant="body2" color="text.secondary">
                                  {task.description || 'No description provided.'}
                                </Typography>
                                <Divider sx={{ opacity: 0.2 }} />
                                <Box>
                                  <Typography variant="caption" color="text.secondary" sx={{ display: 'flex', alignItems: 'center', gap: 0.5, mb: 1 }}>
                                    <PeopleAltOutlined fontSize="small" /> Assigned to:
                                  </Typography>
                                  <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
                                    {task.users?.map((user) => (
                                      <Chip
                                        key={user.id}
                                        avatar={<Avatar>{user.name.charAt(0)}</Avatar>}
                                        label={user.name}
                                        size="small"
                                        variant="outlined"
                                      />
                                    )) || <Typography variant="caption">None</Typography>}
                                  </Box>
                                </Box>
                                {task.status === 'in_progress' && (
                                  <Box>
                                    <Typography variant="caption" color="text.secondary" sx={{ mb: 1, display: 'block' }}>
                                      Employee updates:
                                    </Typography>
                                    <Stack spacing={1}>
                                      {(task.updates || []).length ? (
                                        task.updates.map((update) => (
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
                                              {update.user?.name || 'Employee'}
                                            </Typography>
                                            <Typography variant="body2">{update.message}</Typography>
                                          </Box>
                                        ))
                                      ) : (
                                        <Typography variant="caption" color="text.secondary">
                                          No updates yet.
                                        </Typography>
                                      )}
                                    </Stack>
                                  </Box>
                                )}
                              </Stack>
                            </CardContent>
                          </Card>
                        </Grid>
                      )
                    })}
                  </Grid>
                ) : (
                  <Box sx={{ textAlign: 'center', py: 8 }}>
                    <TaskIcon sx={{ fontSize: 64, color: 'text.secondary', mb: 2, opacity: 0.5 }} />
                    <Typography variant="h6" color="text.secondary">No tasks created yet.</Typography>
                    <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                      Use the form on the left to create your first task.
                    </Typography>
                  </Box>
                )}
              </Stack>
            </Paper>
          </Grid>
        </Grid>
      </Stack>
    </Container>
  )
}
