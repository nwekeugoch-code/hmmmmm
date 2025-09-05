import React, { useState } from 'react';
import {
  Container,
  Box,
  Typography,
  Grid,
  Paper,
  Tabs,
  Tab,
  Button,
  Breadcrumbs,
  Link,
  TextField,
  InputAdornment,
  IconButton,
  Divider,
  List,
  ListItem,
  ListItemText,
  ListItemAvatar,
  Avatar,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Chip
} from '@mui/material';
import {
  Group as GroupIcon,
  Chat as ChatIcon,
  Assignment as AssignmentIcon,
  Search as SearchIcon,
  Add as AddIcon,
  FilterList as FilterListIcon,
  PersonAdd as PersonAddIcon,
  Send as SendIcon,
  Assessment as AssessmentIcon,
  Launch as LaunchIcon
} from '@mui/icons-material';
import { Link as RouterLink } from 'react-router-dom';
import TeamMember from '../components/TeamMember';
// Removed subscription service imports

// Mock data for team members
const teamMembers = [
  {
    id: 1,
    name: 'Sarah Johnson',
    title: 'CQC Assessment Lead',
    role: 'Admin',
    description: 'Oversees the entire CQC assessment process and coordinates team efforts.',
    assignedAreas: ['Safe', 'Well-led'],
    avatar: null
  },
  {
    id: 2,
    name: 'David Chen',
    title: 'Clinical Quality Manager',
    role: 'Manager',
    description: 'Responsible for ensuring clinical quality standards are met across all departments.',
    assignedAreas: ['Effective', 'Caring'],
    avatar: null
  },
  {
    id: 3,
    name: 'Priya Patel',
    title: 'Patient Experience Specialist',
    role: 'Assessor',
    description: 'Focuses on gathering and analyzing patient feedback and experience data.',
    assignedAreas: ['Caring', 'Responsive'],
    avatar: null
  },
  {
    id: 4,
    name: 'James Wilson',
    title: 'Clinical Governance Officer',
    role: 'Contributor',
    description: 'Supports the assessment process with clinical governance expertise.',
    assignedAreas: ['Safe', 'Effective'],
    avatar: null
  },
  {
    id: 5,
    name: 'Emma Thompson',
    title: 'Quality Improvement Lead',
    role: 'Assessor',
    description: 'Leads quality improvement initiatives based on assessment findings.',
    assignedAreas: ['Well-led', 'Responsive'],
    avatar: null
  }
];

// Mock data for recent activities
const recentActivities = [
  {
    id: 1,
    user: 'Sarah Johnson',
    action: 'updated the score for',
    target: 'Safe - S1.2',
    time: '2 hours ago'
  },
  {
    id: 2,
    user: 'David Chen',
    action: 'added new evidence for',
    target: 'Effective - E1.3',
    time: '4 hours ago'
  },
  {
    id: 3,
    user: 'Priya Patel',
    action: 'commented on',
    target: 'Patient Feedback Survey Results',
    time: 'Yesterday'
  },
  {
    id: 4,
    user: 'Emma Thompson',
    action: 'assigned',
    target: 'Responsive - R1.1',
    time: 'Yesterday'
  },
  {
    id: 5,
    user: 'James Wilson',
    action: 'uploaded new evidence for',
    target: 'Safe - S1.1',
    time: '2 days ago'
  }
];

// Mock data for chat messages
const chatMessages = [
  {
    id: 1,
    sender: 'Sarah Johnson',
    message: 'Hi team, I\'ve updated the assessment schedule for next week. Please check your assignments.',
    time: '10:30 AM',
    avatar: null
  },
  {
    id: 2,
    sender: 'David Chen',
    message: 'Thanks Sarah. I\'ve reviewed the evidence for Effective domain and added some comments.',
    time: '10:45 AM',
    avatar: null
  },
  {
    id: 3,
    sender: 'Priya Patel',
    message: 'The patient survey results are now available. I\'ve uploaded them to the evidence section.',
    time: '11:15 AM',
    avatar: null
  },
  {
    id: 4,
    sender: 'James Wilson',
    message: 'I need some clarification on the scoring criteria for S1.3. Can someone help?',
    time: '12:05 PM',
    avatar: null
  },
  {
    id: 5,
    sender: 'Sarah Johnson',
    message: 'Sure James, I\'ll send you the updated guidance document. Let\'s discuss at 2pm.',
    time: '12:10 PM',
    avatar: null
  }
];

function TabPanel(props) {
  const { children, value, index, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`collaboration-tabpanel-${index}`}
      aria-labelledby={`collaboration-tab-${index}`}
      {...other}
    >
      {value === index && (
        <Box sx={{ p: 3 }}>
          {children}
        </Box>
      )}
    </div>
  );
}

const CollaborationPage = () => {
  const [tabValue, setTabValue] = useState(0);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterRole, setFilterRole] = useState('all');
  const [openAddDialog, setOpenAddDialog] = useState(false);
  const [newMessage, setNewMessage] = useState('');
  const [assignedAreas, setAssignedAreas] = useState([]);
  
  const handleTabChange = (event, newValue) => {
    setTabValue(newValue);
  };
  
  const handleSearchChange = (event) => {
    setSearchTerm(event.target.value);
  };
  
  const handleFilterChange = (event) => {
    setFilterRole(event.target.value);
  };
  
  const handleOpenAddDialog = () => {
    setOpenAddDialog(true);
  };
  
  const handleCloseAddDialog = () => {
    setOpenAddDialog(false);
    setAssignedAreas([]);
  };
  
  const handleNewMessageChange = (event) => {
    setNewMessage(event.target.value);
  };
  
  const handleSendMessage = () => {
    if (newMessage.trim()) {
      // In a real app, this would send the message to the server
      console.log('Sending message:', newMessage);
      setNewMessage('');
    }
  };

  const handleAssignedAreasChange = (event) => {
    const value = event.target.value;
    setAssignedAreas(typeof value === 'string' ? value.split(',') : value);
  };
  
  // Filter team members based on search term and role
  const filteredTeamMembers = teamMembers.filter(member => {
    const matchesSearch = member.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                         member.title.toLowerCase().includes(searchTerm.toLowerCase());
    
    if (filterRole === 'all') return matchesSearch;
    
    return matchesSearch && member.role.toLowerCase() === filterRole.toLowerCase();
  });

  return (
    <Box
      sx={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #f8fafc 0%, #e2e8f0 50%, #cbd5e1 100%)',
        position: 'relative',
        '&::before': {
          content: '""',
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'radial-gradient(circle at 20% 80%, rgba(59, 130, 246, 0.1) 0%, transparent 50%), radial-gradient(circle at 80% 20%, rgba(139, 92, 246, 0.08) 0%, transparent 50%)',
          pointerEvents: 'none',
        },
      }}
    >
      <Container maxWidth="lg" sx={{ pt: 4, pb: 4, position: 'relative', zIndex: 1 }}>
        <Box sx={{ mb: 3 }}>
          <Breadcrumbs aria-label="breadcrumb">
            <Link 
              color="inherit" 
              component={RouterLink} 
              to="/dashboard" 
              underline="hover"
              sx={{ color: '#64748b', '&:hover': { color: '#1e293b' } }}
            >
              Dashboard
            </Link>
            <Typography sx={{ color: '#1e293b' }}>Team Collaboration</Typography>
          </Breadcrumbs>
        </Box>

        <Box 
          sx={{ 
            mb: 4,
            animation: 'fadeInUp 0.8s ease-out',
            '@keyframes fadeInUp': {
              '0%': {
                opacity: 0,
                transform: 'translateY(30px)',
              },
              '100%': {
                opacity: 1,
                transform: 'translateY(0)',
              },
            },
          }}
        >
          <Typography 
            variant="h3" 
            component="h1" 
            gutterBottom
            sx={{
              color: '#1e293b',
              fontWeight: 700,
              mb: 2,
            }}
          >
            Team Collaboration
          </Typography>
          <Typography 
            variant="h6" 
            sx={{
              color: '#64748b',
              mb: 3,
              maxWidth: '600px',
            }}
          >
            Work together with your team to complete CQC assessments efficiently and effectively.
          </Typography>
          <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
            <Button 
              variant="contained" 
              startIcon={<AssessmentIcon />}
              component={RouterLink}
              to="/assessment"
              sx={{
                background: 'linear-gradient(45deg, #667eea 0%, #764ba2 100%)',
                color: 'white',
                px: 3,
                py: 1.5,
                borderRadius: 2,
                textTransform: 'none',
                fontSize: '1rem',
                fontWeight: 600,
                boxShadow: '0 4px 15px rgba(102, 126, 234, 0.4)',
                transition: 'all 0.3s ease',
                '&:hover': {
                  transform: 'translateY(-2px)',
                  boxShadow: '0 8px 25px rgba(102, 126, 234, 0.6)',
                  background: 'linear-gradient(45deg, #764ba2 0%, #667eea 100%)',
                },
              }}
            >
              Go to Assessment
            </Button>
            <Button 
              variant="outlined" 
              startIcon={<LaunchIcon />}
              component={RouterLink}
              to="/evidence"
              sx={{
                borderColor: 'rgba(255, 255, 255, 0.3)',
                color: 'white',
                px: 3,
                py: 1.5,
                borderRadius: 2,
                textTransform: 'none',
                fontSize: '1rem',
                fontWeight: 600,
                transition: 'all 0.3s ease',
                '&:hover': {
                  borderColor: 'white',
                  backgroundColor: 'rgba(255, 255, 255, 0.1)',
                  transform: 'translateY(-2px)',
                },
              }}
            >
              View Evidence
            </Button>
          </Box>
        </Box>

      <Paper 
        sx={{ 
          width: '100%', 
          mb: 4,
          background: 'rgba(255, 255, 255, 0.9)',
          backdropFilter: 'blur(20px)',
          border: '1px solid rgba(226, 232, 240, 0.8)',
          borderRadius: 3,
          overflow: 'hidden',
          boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
          animation: 'slideInUp 0.6s ease-out 0.2s both',
          '@keyframes slideInUp': {
            '0%': {
              opacity: 0,
              transform: 'translateY(50px)',
            },
            '100%': {
              opacity: 1,
              transform: 'translateY(0)',
            },
          },
        }}
      >
        <Tabs
          value={tabValue}
          onChange={handleTabChange}
          indicatorColor="primary"
          textColor="primary"
          variant="fullWidth"
          sx={{
            '& .MuiTabs-indicator': {
              background: 'linear-gradient(45deg, #667eea 0%, #764ba2 100%)',
              height: 3,
            },
            '& .MuiTab-root': {
              color: '#64748b',
              fontWeight: 600,
              textTransform: 'none',
              fontSize: '1rem',
              transition: 'all 0.3s ease',
              '&:hover': {
                color: '#1e293b',
                backgroundColor: 'rgba(30, 41, 59, 0.05)',
              },
              '&.Mui-selected': {
                color: '#1e293b',
              },
            },
          }}
        >
          <Tab icon={<GroupIcon />} label="Team Members" />
          <Tab icon={<AssignmentIcon />} label="Activity Feed" />
          <Tab icon={<ChatIcon />} label="Team Chat" />
        </Tabs>

        {/* Team Members Tab */}
        <TabPanel value={tabValue} index={0}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
            <Typography 
              variant="h6"
              sx={{
                color: '#1e293b',
                fontWeight: 600,
              }}
            >
              Assessment Team
            </Typography>
            <Button 
              variant="contained" 
              startIcon={<PersonAddIcon />}
              onClick={handleOpenAddDialog}
              sx={{
                background: 'linear-gradient(45deg, #667eea 0%, #764ba2 100%)',
                color: 'white',
                px: 3,
                py: 1,
                borderRadius: 2,
                textTransform: 'none',
                fontWeight: 600,
                boxShadow: '0 4px 15px rgba(102, 126, 234, 0.4)',
                transition: 'all 0.3s ease',
                '&:hover': {
                  transform: 'translateY(-2px)',
                  boxShadow: '0 8px 25px rgba(102, 126, 234, 0.6)',
                  background: 'linear-gradient(45deg, #764ba2 0%, #667eea 100%)',
                },
              }}
            >
              Add Team Member
            </Button>
          </Box>
          
          <Grid container spacing={2} sx={{ mb: 3 }}>
            <Grid item xs={12} md={8}>
              <TextField
                fullWidth
                placeholder="Search team members..."
                value={searchTerm}
                onChange={handleSearchChange}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <SearchIcon sx={{ color: '#64748b' }} />
                    </InputAdornment>
                  ),
                }}
                size="small"
                variant="outlined"
                sx={{
                  '& .MuiOutlinedInput-root': {
                    backgroundColor: 'rgba(255, 255, 255, 0.8)',
                    borderRadius: 2,
                    '& fieldset': {
                      borderColor: 'rgba(226, 232, 240, 0.8)',
                    },
                    '&:hover fieldset': {
                      borderColor: 'rgba(148, 163, 184, 0.8)',
                    },
                    '&.Mui-focused fieldset': {
                      borderColor: '#667eea',
                    },
                  },
                  '& .MuiInputBase-input': {
                    color: '#1e293b',
                    '&::placeholder': {
                      color: '#94a3b8',
                      opacity: 1,
                    },
                  },
                }}
              />
            </Grid>
            <Grid item xs={12} md={4}>
              <FormControl fullWidth size="small">
                <InputLabel 
                  id="filter-role-label"
                  sx={{ color: '#64748b' }}
                >
                  Filter by Role
                </InputLabel>
                <Select
                  labelId="filter-role-label"
                  value={filterRole}
                  label="Filter by Role"
                  onChange={handleFilterChange}
                  startAdornment={
                    <InputAdornment position="start">
                      <FilterListIcon sx={{ color: '#64748b' }} />
                    </InputAdornment>
                  }
                  sx={{
                    backgroundColor: 'rgba(255, 255, 255, 0.8)',
                    borderRadius: 2,
                    color: '#1e293b',
                    '& .MuiOutlinedInput-notchedOutline': {
                      borderColor: 'rgba(226, 232, 240, 0.8)',
                    },
                    '&:hover .MuiOutlinedInput-notchedOutline': {
                      borderColor: 'rgba(148, 163, 184, 0.8)',
                    },
                    '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                      borderColor: '#667eea',
                    },
                    '& .MuiSvgIcon-root': {
                      color: '#64748b',
                    },
                  }}
                  MenuProps={{
                    PaperProps: {
                      sx: {
                        backgroundColor: 'rgba(255, 255, 255, 0.95)',
                        backdropFilter: 'blur(20px)',
                        border: '1px solid rgba(226, 232, 240, 0.8)',
                        boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
                        '& .MuiMenuItem-root': {
                          color: '#1e293b',
                          '&:hover': {
                            backgroundColor: 'rgba(59, 130, 246, 0.1)',
                          },
                          '&.Mui-selected': {
                            backgroundColor: 'rgba(102, 126, 234, 0.15)',
                          },
                        },
                      },
                    },
                  }}
                >
                  <MenuItem value="all">All Roles</MenuItem>
                  <MenuItem value="admin">Admin</MenuItem>
                  <MenuItem value="manager">Manager</MenuItem>
                  <MenuItem value="assessor">Assessor</MenuItem>
                  <MenuItem value="contributor">Contributor</MenuItem>
                </Select>
              </FormControl>
            </Grid>
          </Grid>
          
          <Divider sx={{ mb: 3, borderColor: 'rgba(226, 232, 240, 0.6)' }} />
          
          <Box>
            {filteredTeamMembers.length > 0 ? (
              filteredTeamMembers.map(member => (
                <TeamMember key={member.id} member={member} />
              ))
            ) : (
              <Box sx={{ textAlign: 'center', py: 4 }}>
                <Typography 
                  variant="body1" 
                  sx={{ 
                    color: '#64748b',
                    fontSize: '1.1rem',
                  }}
                >
                  No team members found matching your criteria.
                </Typography>
              </Box>
            )}
          </Box>
        </TabPanel>

        {/* Activity Feed Tab */}
        <TabPanel value={tabValue} index={1}>
          <Box sx={{ mb: 3 }}>
            <Typography 
              variant="h6" 
              gutterBottom
              sx={{
                color: '#1e293b',
                fontWeight: 600,
              }}
            >
              Recent Activities
            </Typography>
            <Typography 
              variant="body2" 
              sx={{
                color: '#64748b',
              }}
            >
              Track all assessment-related activities across your team.
            </Typography>
          </Box>
          
          <List 
            sx={{ 
              width: '100%', 
              background: 'rgba(255, 255, 255, 0.8)',
              borderRadius: 2,
              border: '1px solid rgba(226, 232, 240, 0.8)',
              boxShadow: '0 2px 10px rgba(0,0,0,0.05)',
            }}
          >
            {recentActivities.map((activity) => (
              <React.Fragment key={activity.id}>
                <ListItem 
                  alignItems="flex-start"
                  sx={{
                    transition: 'all 0.2s ease',
                    '&:hover': {
                      backgroundColor: 'rgba(59, 130, 246, 0.05)',
                    },
                  }}
                >
                  <ListItemAvatar>
                    <Avatar 
                      sx={{
                        background: 'linear-gradient(45deg, #667eea 0%, #764ba2 100%)',
                        color: 'white',
                        fontWeight: 600,
                      }}
                    >
                      {activity.user.charAt(0)}
                    </Avatar>
                  </ListItemAvatar>
                  <ListItemText
                    primary={
                      <Typography component="span" variant="body1" sx={{ color: '#1e293b' }}>
                        <Typography 
                          component="span" 
                          sx={{ 
                            fontWeight: 'bold',
                            color: '#1e293b',
                          }}
                        >
                          {activity.user}
                        </Typography>
                        <Typography 
                          component="span" 
                          sx={{ color: '#64748b' }}
                        >
                          {' '}{activity.action}{' '}
                        </Typography>
                        <Typography 
                          component={RouterLink}
                          to="/assessment"
                          sx={{ 
                            fontWeight: 'medium', 
                            color: '#667eea',
                            textDecoration: 'none',
                            transition: 'color 0.2s ease',
                            '&:hover': {
                              color: '#764ba2',
                              textDecoration: 'underline'
                            }
                          }}
                        >
                          {activity.target}
                        </Typography>
                      </Typography>
                    }
                    secondary={
                      <Typography
                        component="span"
                        variant="body2"
                        sx={{
                          color: '#94a3b8',
                          fontSize: '0.85rem',
                        }}
                      >
                        {activity.time}
                      </Typography>
                    }
                  />
                </ListItem>
                <Divider 
                  variant="inset" 
                  component="li" 
                  sx={{ borderColor: 'rgba(226, 232, 240, 0.6)' }}
                />
              </React.Fragment>
            ))}
          </List>
          
          <Box sx={{ display: 'flex', justifyContent: 'center', mt: 3, gap: 2 }}>
            <Button 
              variant="outlined"
              sx={{
                borderColor: 'rgba(30, 41, 59, 0.3)',
                color: '#1e293b',
                px: 3,
                py: 1,
                borderRadius: 2,
                textTransform: 'none',
                fontWeight: 600,
                transition: 'all 0.3s ease',
                '&:hover': {
                  borderColor: '#1e293b',
                  backgroundColor: 'rgba(30, 41, 59, 0.05)',
                  transform: 'translateY(-2px)',
                },
              }}
            >
              View More Activities
            </Button>
            <Button 
              variant="contained" 
              startIcon={<AssessmentIcon />}
              component={RouterLink}
              to="/assessment"
              sx={{
                background: 'linear-gradient(45deg, #667eea 0%, #764ba2 100%)',
                color: 'white',
                px: 3,
                py: 1,
                borderRadius: 2,
                textTransform: 'none',
                fontWeight: 600,
                boxShadow: '0 4px 15px rgba(102, 126, 234, 0.4)',
                transition: 'all 0.3s ease',
                '&:hover': {
                  transform: 'translateY(-2px)',
                  boxShadow: '0 8px 25px rgba(102, 126, 234, 0.6)',
                  background: 'linear-gradient(45deg, #764ba2 0%, #667eea 100%)',
                },
              }}
            >
              Go to Assessment
            </Button>
          </Box>
        </TabPanel>

        {/* Team Chat Tab */}
        <TabPanel value={tabValue} index={2}>
          <Box sx={{ mb: 3 }}>
            <Typography 
              variant="h6" 
              gutterBottom
              sx={{
                color: '#1e293b',
                fontWeight: 600,
              }}
            >
              Team Chat
            </Typography>
            <Typography 
              variant="body2" 
              sx={{
                color: '#64748b',
                mb: 2,
              }}
            >
              Communicate with your team in real-time about assessment tasks.
            </Typography>
            <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
              <Button 
                size="small" 
                variant="outlined" 
                startIcon={<AssessmentIcon />}
                component={RouterLink}
                to="/assessment"
                sx={{
                  borderColor: 'rgba(30, 41, 59, 0.3)',
                  color: '#1e293b',
                  borderRadius: 2,
                  textTransform: 'none',
                  fontWeight: 500,
                  transition: 'all 0.2s ease',
                  '&:hover': {
                    borderColor: '#667eea',
                    backgroundColor: 'rgba(102, 126, 234, 0.1)',
                    color: '#667eea',
                  },
                }}
              >
                Assessment
              </Button>
              <Button 
                size="small" 
                variant="outlined" 
                startIcon={<LaunchIcon />}
                component={RouterLink}
                to="/evidence"
                sx={{
                  borderColor: 'rgba(30, 41, 59, 0.3)',
                  color: '#1e293b',
                  borderRadius: 2,
                  textTransform: 'none',
                  fontWeight: 500,
                  transition: 'all 0.2s ease',
                  '&:hover': {
                    borderColor: '#764ba2',
                    backgroundColor: 'rgba(118, 75, 162, 0.1)',
                    color: '#764ba2',
                  },
                }}
              >
                Evidence
              </Button>
            </Box>
          </Box>
          
          <Paper 
            elevation={0} 
            sx={{ 
              height: '400px', 
              mb: 2, 
              p: 2, 
              display: 'flex', 
              flexDirection: 'column',
              overflowY: 'auto',
              background: 'rgba(255, 255, 255, 0.8)',
              backdropFilter: 'blur(10px)',
              border: '1px solid rgba(226, 232, 240, 0.8)',
              borderRadius: 3,
              boxShadow: '0 2px 10px rgba(0,0,0,0.05)',
            }}
          >
            {chatMessages.map((message) => (
              <Box 
                key={message.id} 
                sx={{ 
                  display: 'flex', 
                  mb: 2,
                  flexDirection: 'column'
                }}
              >
                <Box sx={{ display: 'flex', alignItems: 'flex-start' }}>
                  <Avatar sx={{ 
                    mr: 1, 
                    width: 36, 
                    height: 36,
                    background: 'linear-gradient(45deg, #667eea 0%, #764ba2 100%)',
                    color: 'white',
                    fontWeight: 600,
                  }}>
                    {message.sender.charAt(0)}
                  </Avatar>
                  <Box>
                    <Box sx={{ display: 'flex', alignItems: 'baseline' }}>
                      <Typography variant="subtitle2" sx={{ fontWeight: 'bold', mr: 1, color: '#1e293b' }}>
                        {message.sender}
                      </Typography>
                      <Typography variant="caption" sx={{ color: '#64748b' }}>
                        {message.time}
                      </Typography>
                    </Box>
                    <Paper 
                      elevation={0} 
                      sx={{ 
                        p: 1.5, 
                        background: 'rgba(255, 255, 255, 0.1)', 
                        backdropFilter: 'blur(10px)',
                        border: '1px solid rgba(255, 255, 255, 0.1)',
                        borderRadius: 2,
                        maxWidth: '80%'
                      }}
                    >
                      <Typography variant="body2" sx={{ color: '#374151', mt: 0.5 }}>
                        {message.message}
                      </Typography>
                    </Paper>
                  </Box>
                </Box>
              </Box>
            ))}
          </Paper>
          
          <Box>
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
              <TextField
                fullWidth
                placeholder="Type your message..."
                variant="outlined"
                size="small"
                value={newMessage}
                onChange={handleNewMessageChange}
                onKeyPress={(e) => {
                  if (e.key === 'Enter') {
                    handleSendMessage();
                  }
                }}
                sx={{
                  '& .MuiOutlinedInput-root': {
                    backgroundColor: 'rgba(255, 255, 255, 0.8)',
                    borderRadius: 2,
                    '& fieldset': {
                      borderColor: 'rgba(226, 232, 240, 0.8)',
                    },
                    '&:hover fieldset': {
                      borderColor: 'rgba(148, 163, 184, 0.8)',
                    },
                    '&.Mui-focused fieldset': {
                      borderColor: '#667eea',
                    },
                  },
                  '& .MuiInputBase-input': {
                    color: '#1e293b',
                    '&::placeholder': {
                      color: '#94a3b8',
                      opacity: 1,
                    },
                  },
                }}
              />
              <IconButton 
                sx={{ 
                  ml: 1,
                  background: 'linear-gradient(45deg, #667eea 0%, #764ba2 100%)',
                  color: 'white',
                  '&:hover': {
                    background: 'linear-gradient(45deg, #764ba2 0%, #667eea 100%)',
                    transform: 'scale(1.05)',
                  },
                  '&:disabled': {
                    background: 'rgba(148, 163, 184, 0.3)',
                    color: 'rgba(148, 163, 184, 0.6)',
                  },
                }}
                onClick={handleSendMessage}
                disabled={!newMessage.trim()}
              >
                <SendIcon />
              </IconButton>
            </Box>
            <Typography variant="caption" sx={{ color: '#64748b' }}>
              💡 Tip: Mention specific assessment areas (Safe, Effective, Caring, Responsive, Well-led) to help team members quickly identify relevant discussions.
            </Typography>
          </Box>
        </TabPanel>
      </Paper>
      
      {/* Add Team Member Dialog */}
      <Dialog 
        open={openAddDialog} 
        onClose={handleCloseAddDialog} 
        maxWidth="sm" 
        fullWidth
        PaperProps={{
          sx: {
            background: 'rgba(30, 30, 30, 0.95)',
            backdropFilter: 'blur(20px)',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            borderRadius: 3,
          }
        }}
      >
        <DialogTitle sx={{ color: 'white', fontWeight: 600 }}>Add Team Member</DialogTitle>
        <DialogContent>
          <Grid container spacing={2} sx={{ mt: 1 }}>
            <Grid item xs={12} sm={6}>
              <TextField
                label="First Name"
                fullWidth
                required
                sx={{
                  '& .MuiOutlinedInput-root': {
                    backgroundColor: 'rgba(255, 255, 255, 0.05)',
                    '& fieldset': {
                      borderColor: 'rgba(255, 255, 255, 0.2)',
                    },
                    '&:hover fieldset': {
                      borderColor: 'rgba(255, 255, 255, 0.3)',
                    },
                    '&.Mui-focused fieldset': {
                      borderColor: '#667eea',
                    },
                  },
                  '& .MuiInputBase-input': {
                    color: 'white',
                  },
                  '& .MuiInputLabel-root': {
                    color: 'rgba(255, 255, 255, 0.7)',
                    '&.Mui-focused': {
                      color: '#667eea',
                    },
                  },
                }}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                label="Last Name"
                fullWidth
                required
                sx={{
                  '& .MuiOutlinedInput-root': {
                    backgroundColor: 'rgba(255, 255, 255, 0.05)',
                    '& fieldset': {
                      borderColor: 'rgba(255, 255, 255, 0.2)',
                    },
                    '&:hover fieldset': {
                      borderColor: 'rgba(255, 255, 255, 0.3)',
                    },
                    '&.Mui-focused fieldset': {
                      borderColor: '#667eea',
                    },
                  },
                  '& .MuiInputBase-input': {
                    color: 'white',
                  },
                  '& .MuiInputLabel-root': {
                    color: 'rgba(255, 255, 255, 0.7)',
                    '&.Mui-focused': {
                      color: '#667eea',
                    },
                  },
                }}
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                label="Email Address"
                fullWidth
                required
                type="email"
                sx={{
                  '& .MuiOutlinedInput-root': {
                    backgroundColor: 'rgba(255, 255, 255, 0.05)',
                    '& fieldset': {
                      borderColor: 'rgba(255, 255, 255, 0.2)',
                    },
                    '&:hover fieldset': {
                      borderColor: 'rgba(255, 255, 255, 0.3)',
                    },
                    '&.Mui-focused fieldset': {
                      borderColor: '#667eea',
                    },
                  },
                  '& .MuiInputBase-input': {
                    color: 'white',
                  },
                  '& .MuiInputLabel-root': {
                    color: 'rgba(255, 255, 255, 0.7)',
                    '&.Mui-focused': {
                      color: '#667eea',
                    },
                  },
                }}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                label="Job Title"
                fullWidth
                required
                sx={{
                  '& .MuiOutlinedInput-root': {
                    backgroundColor: 'rgba(255, 255, 255, 0.05)',
                    '& fieldset': {
                      borderColor: 'rgba(255, 255, 255, 0.2)',
                    },
                    '&:hover fieldset': {
                      borderColor: 'rgba(255, 255, 255, 0.3)',
                    },
                    '&.Mui-focused fieldset': {
                      borderColor: '#667eea',
                    },
                  },
                  '& .MuiInputBase-input': {
                    color: 'white',
                  },
                  '& .MuiInputLabel-root': {
                    color: 'rgba(255, 255, 255, 0.7)',
                    '&.Mui-focused': {
                      color: '#667eea',
                    },
                  },
                }}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <FormControl 
                fullWidth 
                required
                sx={{
                  '& .MuiOutlinedInput-root': {
                    backgroundColor: 'rgba(255, 255, 255, 0.05)',
                    '& fieldset': {
                      borderColor: 'rgba(255, 255, 255, 0.2)',
                    },
                    '&:hover fieldset': {
                      borderColor: 'rgba(255, 255, 255, 0.3)',
                    },
                    '&.Mui-focused fieldset': {
                      borderColor: '#667eea',
                    },
                  },
                  '& .MuiSelect-select': {
                    color: 'white',
                  },
                  '& .MuiInputLabel-root': {
                    color: 'rgba(255, 255, 255, 0.7)',
                    '&.Mui-focused': {
                      color: '#667eea',
                    },
                  },
                  '& .MuiSvgIcon-root': {
                    color: 'rgba(255, 255, 255, 0.7)',
                  },
                }}
              >
                <InputLabel>Role</InputLabel>
                <Select 
                  label="Role"
                  MenuProps={{
                    PaperProps: {
                      sx: {
                        backgroundColor: 'rgba(30, 30, 30, 0.95)',
                        backdropFilter: 'blur(10px)',
                        border: '1px solid rgba(255, 255, 255, 0.1)',
                        '& .MuiMenuItem-root': {
                          color: 'white',
                          '&:hover': {
                            backgroundColor: 'rgba(255, 255, 255, 0.1)',
                          },
                          '&.Mui-selected': {
                            backgroundColor: 'rgba(102, 126, 234, 0.2)',
                            '&:hover': {
                              backgroundColor: 'rgba(102, 126, 234, 0.3)',
                            },
                          },
                        },
                      },
                    },
                  }}
                >
                  <MenuItem value="Admin">Admin</MenuItem>
                  <MenuItem value="Manager">Manager</MenuItem>
                  <MenuItem value="Assessor">Assessor</MenuItem>
                  <MenuItem value="Contributor">Contributor</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12}>
              <FormControl 
                fullWidth
                sx={{
                  '& .MuiOutlinedInput-root': {
                    backgroundColor: 'rgba(255, 255, 255, 0.05)',
                    '& fieldset': {
                      borderColor: 'rgba(255, 255, 255, 0.2)',
                    },
                    '&:hover fieldset': {
                      borderColor: 'rgba(255, 255, 255, 0.3)',
                    },
                    '&.Mui-focused fieldset': {
                      borderColor: '#667eea',
                    },
                  },
                  '& .MuiSelect-select': {
                    color: 'white',
                  },
                  '& .MuiInputLabel-root': {
                    color: 'rgba(255, 255, 255, 0.7)',
                    '&.Mui-focused': {
                      color: '#667eea',
                    },
                  },
                  '& .MuiSvgIcon-root': {
                    color: 'rgba(255, 255, 255, 0.7)',
                  },
                }}
              >
                <InputLabel>Assigned Areas</InputLabel>
                <Select
                  multiple
                  value={assignedAreas}
                  onChange={handleAssignedAreasChange}
                  label="Assigned Areas"
                  renderValue={(selected) => (
                    <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
                      {selected.map((value) => (
                        <Chip 
                          key={value} 
                          label={value} 
                          size="small" 
                          sx={{
                            backgroundColor: 'rgba(102, 126, 234, 0.3)',
                            color: 'white',
                            '& .MuiChip-deleteIcon': {
                              color: 'rgba(255, 255, 255, 0.7)',
                              '&:hover': {
                                color: 'white',
                              },
                            },
                          }}
                        />
                      ))}
                    </Box>
                  )}
                  MenuProps={{
                    PaperProps: {
                      sx: {
                        backgroundColor: 'rgba(30, 30, 30, 0.95)',
                        backdropFilter: 'blur(10px)',
                        border: '1px solid rgba(255, 255, 255, 0.1)',
                        '& .MuiMenuItem-root': {
                          color: 'white',
                          '&:hover': {
                            backgroundColor: 'rgba(255, 255, 255, 0.1)',
                          },
                          '&.Mui-selected': {
                            backgroundColor: 'rgba(102, 126, 234, 0.2)',
                            '&:hover': {
                              backgroundColor: 'rgba(102, 126, 234, 0.3)',
                            },
                          },
                        },
                      },
                    },
                  }}
                >
                  <MenuItem value="Safe">Safe</MenuItem>
                  <MenuItem value="Effective">Effective</MenuItem>
                  <MenuItem value="Caring">Caring</MenuItem>
                  <MenuItem value="Responsive">Responsive</MenuItem>
                  <MenuItem value="Well-led">Well-led</MenuItem>
                </Select>
              </FormControl>
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions>
          <Button 
            onClick={handleCloseAddDialog}
            sx={{
              color: 'rgba(255, 255, 255, 0.7)',
              '&:hover': {
                backgroundColor: 'rgba(255, 255, 255, 0.1)',
                color: 'white',
              },
            }}
          >
            Cancel
          </Button>
          <Button 
            variant="contained" 
            onClick={handleCloseAddDialog}
            sx={{
              background: 'linear-gradient(45deg, #667eea 0%, #764ba2 100%)',
              color: 'white',
              '&:hover': {
                background: 'linear-gradient(45deg, #764ba2 0%, #667eea 100%)',
                boxShadow: '0 4px 15px rgba(102, 126, 234, 0.4)',
              },
            }}
          >
            Add Member
          </Button>
        </DialogActions>
      </Dialog>
      </Container>
    </Box>
  );
};

export default CollaborationPage;