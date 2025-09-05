import React, { useState, useEffect } from 'react';
import {
  Box,
  Container,
  Grid,
  Paper,
  Typography,
  Card,
  CardContent,
  Tabs,
  Tab,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  Divider,
  Button,
  Chip,
  LinearProgress,
  Alert,
} from '@mui/material';
import { Link as RouterLink, useLocation } from 'react-router-dom';
import AssignmentIcon from '@mui/icons-material/Assignment';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import ErrorIcon from '@mui/icons-material/Error';
import WarningIcon from '@mui/icons-material/Warning';
import InfoIcon from '@mui/icons-material/Info';
import AssessmentIcon from '@mui/icons-material/Assessment';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import { Doughnut } from 'react-chartjs-2';
// Removed subscription service import
import WelcomeBanner from '../components/WelcomeBanner';
import { useAuth } from '../context/AuthContext';

ChartJS.register(ArcElement, Tooltip, Legend);

function DashboardPage() {
  const location = useLocation();
  const { user } = useAuth();
  const [tabValue, setTabValue] = useState(0);
  const [showWelcomeBanner, setShowWelcomeBanner] = useState(false);
  const [welcomeMessage, setWelcomeMessage] = useState('');
  // Removed subscription-related state variables

  const handleTabChange = (event, newValue) => {
    setTabValue(newValue);
  };

  const handleDismissWelcome = () => {
    setShowWelcomeBanner(false);
  };

  // Check for new user
  useEffect(() => {
    const loadUserData = async () => {
      try {
        // Check if this is a new user from registration
        const isNewUser = location.state?.isNewUser;
        const message = location.state?.message;
        
        if (isNewUser && message) {
          setShowWelcomeBanner(true);
          setWelcomeMessage(message);
          // Clear the state to prevent showing on refresh
          window.history.replaceState({}, document.title);
        }
        // Removed subscription-related logic
      } catch (error) {
        console.error('Error loading user data:', error);
      }
    };

    loadUserData();
  }, [location.state, user]);

  // Mock data for CQC assessment
  const cqcCategories = [
    { name: 'Safe', score: 75, color: '#4caf50' },
    { name: 'Effective', score: 82, color: '#2196f3' },
    { name: 'Caring', score: 90, color: '#9c27b0' },
    { name: 'Responsive', score: 68, color: '#ff9800' },
    { name: 'Well-led', score: 72, color: '#03a9f4' },
  ];

  const recentActivities = [
    { id: 1, user: 'John Smith', action: 'Updated evidence for S1.1', time: '2 hours ago' },
    { id: 2, user: 'Sarah Johnson', action: 'Added new document to E2.3', time: '4 hours ago' },
    { id: 3, user: 'Mike Brown', action: 'Completed assessment for C3.2', time: '1 day ago' },
    { id: 4, user: 'Lisa Taylor', action: 'Added comment to R1.4', time: '2 days ago' },
  ];

  const upcomingTasks = [
    { id: 1, task: 'Complete Safe domain assessment', dueDate: '2023-09-15', priority: 'High' },
    { id: 2, task: 'Upload staff training records', dueDate: '2023-09-18', priority: 'Medium' },
    { id: 3, task: 'Review patient feedback survey', dueDate: '2023-09-20', priority: 'Medium' },
    { id: 4, task: 'Update medication management policy', dueDate: '2023-09-25', priority: 'Low' },
  ];

  const qualityStatements = [
    { id: 'S1.1', name: 'Safe systems, pathways and transitions', score: 3, status: 'Good' },
    { id: 'S1.2', name: 'Safe environments', score: 2, status: 'Requires Improvement' },
    { id: 'S1.3', name: 'Safe equipment, devices and medicines', score: 3, status: 'Good' },
    { id: 'S1.4', name: 'Safe and effective staffing', score: 3, status: 'Good' },
    { id: 'S1.5', name: 'Infection prevention and control', score: 4, status: 'Outstanding' },
    { id: 'S1.6', name: 'Learning culture', score: 2, status: 'Requires Improvement' },
  ];

  // Chart data
  const overallScoreData = {
    labels: cqcCategories.map(cat => cat.name),
    datasets: [
      {
        data: cqcCategories.map(cat => cat.score),
        backgroundColor: cqcCategories.map(cat => cat.color),
        borderWidth: 0,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom',
      },
    },
  };

  // Helper function to get status icon
  const getStatusIcon = (score) => {
    switch (score) {
      case 1:
        return <ErrorIcon color="error" />;
      case 2:
        return <WarningIcon sx={{ color: 'warning.main' }} />;
      case 3:
        return <CheckCircleIcon color="success" />;
      case 4:
        return <InfoIcon color="info" />;
      default:
        return null;
    }
  };

  // Helper function to get priority chip color
  const getPriorityColor = (priority) => {
    switch (priority.toLowerCase()) {
      case 'high':
        return 'error';
      case 'medium':
        return 'warning';
      case 'low':
        return 'success';
      default:
        return 'default';
    }
  };

  return (
    <Container 
      maxWidth="xl" 
      sx={{ 
        py: 4,
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)',
        position: 'relative',
        '&::before': {
          content: '""',
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'radial-gradient(circle at 20% 80%, rgba(120, 119, 198, 0.3) 0%, transparent 50%), radial-gradient(circle at 80% 20%, rgba(255, 119, 198, 0.15) 0%, transparent 50%)',
          pointerEvents: 'none',
        }
      }}
    >
      {/* Welcome Banner for New Users */}
      {showWelcomeBanner && (
        <WelcomeBanner
          message={welcomeMessage}
          onDismiss={handleDismissWelcome}
        />
      )}
      
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
        <Typography variant="h4" component="h1">
          CQC Assessment Dashboard
        </Typography>
        <Button
          component={RouterLink}
          to="/assessment"
          variant="contained"
          startIcon={<AssessmentIcon />}
          sx={{ ml: 2 }}
        >
          Go to Assessment
        </Button>
      </Box>

      {/* Netflix-Style Overview Cards */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} md={3}>
          <Box 
            sx={{ 
              p: 3, 
              height: '100%', 
              borderRadius: 3,
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              color: 'white',
              cursor: 'pointer',
              transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
              transform: 'translateY(0)',
              boxShadow: '0 4px 20px rgba(102, 126, 234, 0.3)',
              animation: 'slideInUp 0.6s ease-out',
              animationDelay: '0.1s',
              animationFillMode: 'both',
              '@keyframes slideInUp': {
                '0%': {
                  opacity: 0,
                  transform: 'translateY(30px)',
                },
                '100%': {
                  opacity: 1,
                  transform: 'translateY(0)',
                },
              },
              '&:hover': {
                transform: 'translateY(-8px) scale(1.02)',
                boxShadow: '0 12px 40px rgba(102, 126, 234, 0.4)',
                background: 'linear-gradient(135deg, #764ba2 0%, #667eea 100%)',
              }
            }}
          >
            <Typography variant="h6" gutterBottom sx={{ opacity: 0.9, fontWeight: 500 }}>Overall Score</Typography>
            <Typography variant="h3" sx={{ fontWeight: 'bold', mb: 1, textShadow: '0 2px 4px rgba(0,0,0,0.3)' }}>
              77%
            </Typography>
            <Typography variant="body2" sx={{ opacity: 0.8 }}>
              Current rating: Good
            </Typography>
          </Box>
        </Grid>

        <Grid item xs={12} md={3}>
          <Box 
            sx={{ 
              p: 3, 
              height: '100%', 
              borderRadius: 3,
              background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
              color: 'white',
              cursor: 'pointer',
              transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
              transform: 'translateY(0)',
              boxShadow: '0 4px 20px rgba(240, 147, 251, 0.3)',
              animation: 'slideInUp 0.6s ease-out',
              animationDelay: '0.2s',
              animationFillMode: 'both',
              '@keyframes slideInUp': {
                '0%': {
                  opacity: 0,
                  transform: 'translateY(30px)',
                },
                '100%': {
                  opacity: 1,
                  transform: 'translateY(0)',
                },
              },
              '&:hover': {
                transform: 'translateY(-8px) scale(1.02)',
                boxShadow: '0 12px 40px rgba(240, 147, 251, 0.4)',
                background: 'linear-gradient(135deg, #f5576c 0%, #f093fb 100%)',
              }
            }}
          >
            <Typography variant="h6" gutterBottom sx={{ opacity: 0.9, fontWeight: 500 }}>Quality Statements</Typography>
            <Typography variant="h3" sx={{ fontWeight: 'bold', mb: 1, textShadow: '0 2px 4px rgba(0,0,0,0.3)' }}>
              32/42
            </Typography>
            <Typography variant="body2" sx={{ opacity: 0.8 }}>
              Statements assessed
            </Typography>
          </Box>
        </Grid>

        <Grid item xs={12} md={3}>
          <Box 
            sx={{ 
              p: 3, 
              height: '100%', 
              borderRadius: 3,
              background: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
              color: 'white',
              cursor: 'pointer',
              transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
              transform: 'translateY(0)',
              boxShadow: '0 4px 20px rgba(79, 172, 254, 0.3)',
              animation: 'slideInUp 0.6s ease-out',
              animationDelay: '0.3s',
              animationFillMode: 'both',
              '@keyframes slideInUp': {
                '0%': {
                  opacity: 0,
                  transform: 'translateY(30px)',
                },
                '100%': {
                  opacity: 1,
                  transform: 'translateY(0)',
                },
              },
              '&:hover': {
                transform: 'translateY(-8px) scale(1.02)',
                boxShadow: '0 12px 40px rgba(79, 172, 254, 0.4)',
                background: 'linear-gradient(135deg, #00f2fe 0%, #4facfe 100%)',
              }
            }}
          >
            <Typography variant="h6" gutterBottom sx={{ opacity: 0.9, fontWeight: 500 }}>Evidence Items</Typography>
            <Typography variant="h3" sx={{ fontWeight: 'bold', mb: 1, textShadow: '0 2px 4px rgba(0,0,0,0.3)' }}>
              128
            </Typography>
            <Typography variant="body2" sx={{ opacity: 0.8 }}>
              Documents uploaded
            </Typography>
          </Box>
        </Grid>

        <Grid item xs={12} md={3}>
          <Box 
            sx={{ 
              p: 3, 
              height: '100%', 
              borderRadius: 3,
              background: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
              color: 'white',
              cursor: 'pointer',
              transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
              transform: 'translateY(0)',
              boxShadow: '0 4px 20px rgba(250, 112, 154, 0.3)',
              animation: 'slideInUp 0.6s ease-out',
              animationDelay: '0.4s',
              animationFillMode: 'both',
              '@keyframes slideInUp': {
                '0%': {
                  opacity: 0,
                  transform: 'translateY(30px)',
                },
                '100%': {
                  opacity: 1,
                  transform: 'translateY(0)',
                },
              },
              '&:hover': {
                transform: 'translateY(-8px) scale(1.02)',
                boxShadow: '0 12px 40px rgba(250, 112, 154, 0.4)',
                background: 'linear-gradient(135deg, #fee140 0%, #fa709a 100%)',
              }
            }}
          >
            <Typography variant="h6" gutterBottom sx={{ opacity: 0.9, fontWeight: 500 }}>Action Items</Typography>
            <Typography variant="h3" sx={{ fontWeight: 'bold', mb: 1, textShadow: '0 2px 4px rgba(0,0,0,0.3)' }}>
              14
            </Typography>
            <Typography variant="body2" sx={{ opacity: 0.8 }}>
              Tasks pending
            </Typography>
          </Box>
        </Grid>
      </Grid>

      {/* Main Content */}
      <Grid container spacing={4}>
        {/* Left Column */}
        <Grid item xs={12} md={8}>
          <Box 
            sx={{ 
              p: 4, 
              mb: 4, 
              borderRadius: 4,
              background: 'linear-gradient(135deg, rgba(255,255,255,0.9) 0%, rgba(255,255,255,0.7) 100%)',
              backdropFilter: 'blur(10px)',
              border: '1px solid rgba(255,255,255,0.2)',
              boxShadow: '0 8px 32px rgba(0,0,0,0.1)',
              transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
              '&:hover': {
                transform: 'translateY(-4px)',
                boxShadow: '0 16px 48px rgba(0,0,0,0.15)',
              }
            }}
          >
            <Tabs
              value={tabValue}
              onChange={handleTabChange}
              indicatorColor="primary"
              textColor="primary"
              variant="fullWidth"
              sx={{
                mb: 3,
                '& .MuiTab-root': {
                  textTransform: 'none',
                  fontWeight: 600,
                  fontSize: '1rem',
                },
                '& .Mui-selected': {
                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                }
              }}
            >
              <Tab label="Quality Statements" />
              <Tab label="Evidence" />
              <Tab label="Action Plan" />
            </Tabs>
            <Box>
              {tabValue === 0 && (
                <>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
                    <Typography variant="h6">Safe Domain Statements</Typography>
                    <Button 
                      component={RouterLink}
                      to="/assessment"
                      variant="outlined" 
                      size="small"
                    >
                      View All Domains
                    </Button>
                  </Box>
                  <List>
                    {qualityStatements.map((statement) => (
                      <React.Fragment key={statement.id}>
                        <ListItem 
                          button
                          component={RouterLink}
                          to="/assessment"
                          sx={{ '&:hover': { bgcolor: 'action.hover' } }}
                        >
                          <ListItemIcon>
                            {getStatusIcon(statement.score)}
                          </ListItemIcon>
                          <ListItemText
                            primary={
                              <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                                <Typography variant="subtitle1">
                                  {statement.id}: {statement.name}
                                </Typography>
                                <Chip
                                  label={statement.status}
                                  size="small"
                                  color={statement.score >= 3 ? 'success' : 'warning'}
                                  variant="outlined"
                                />
                              </Box>
                            }
                            secondary={
                              <Box sx={{ mt: 1 }}>
                                <Typography variant="body2" color="text.secondary" gutterBottom>
                                  Evidence strength:
                                </Typography>
                                <LinearProgress
                                  variant="determinate"
                                  value={(statement.score / 4) * 100}
                                  sx={{ height: 8, borderRadius: 5 }}
                                />
                              </Box>
                            }
                          />
                        </ListItem>
                        <Divider variant="inset" component="li" />
                      </React.Fragment>
                    ))}
                  </List>
                </>
              )}
              {tabValue === 1 && (
                <Box>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
                    <Typography variant="h6">Evidence Overview</Typography>
                    <Button 
                      component={RouterLink}
                      to="/evidence"
                      variant="contained"
                      size="small"
                    >
                      Manage Evidence
                    </Button>
                  </Box>
                  <Typography variant="body1" color="text.secondary">
                    128 evidence items uploaded across all CQC domains. 
                    Click "Manage Evidence" to view, organize, and link evidence to quality statements.
                  </Typography>
                </Box>
              )}
              {tabValue === 2 && (
                <Box>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
                    <Typography variant="h6">Action Plan</Typography>
                    <Button 
                      component={RouterLink}
                      to="/assessment"
                      variant="contained"
                      size="small"
                    >
                      Complete Assessment
                    </Button>
                  </Box>
                  <Typography variant="body1" color="text.secondary">
                    14 action items identified from current assessment progress. 
                    Complete your assessment to generate a comprehensive action plan.
                  </Typography>
                </Box>
              )}
            </Box>
          </Box>

          <Box 
            sx={{ 
              p: 4, 
              borderRadius: 4,
              background: 'linear-gradient(135deg, rgba(255,255,255,0.9) 0%, rgba(255,255,255,0.7) 100%)',
              backdropFilter: 'blur(10px)',
              border: '1px solid rgba(255,255,255,0.2)',
              boxShadow: '0 8px 32px rgba(0,0,0,0.1)',
              transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
              '&:hover': {
                transform: 'translateY(-4px)',
                boxShadow: '0 16px 48px rgba(0,0,0,0.15)',
              }
            }}
          >
            <Typography variant="h5" gutterBottom sx={{ fontWeight: 600, background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Recent Activity</Typography>
            <List>
              {recentActivities.map((activity) => (
                <React.Fragment key={activity.id}>
                  <ListItem>
                    <ListItemIcon>
                      <AssignmentIcon color="primary" />
                    </ListItemIcon>
                    <ListItemText
                      primary={activity.action}
                      secondary={
                        <>
                          <Typography component="span" variant="body2" color="text.primary">
                            {activity.user}
                          </Typography>
                          {` — ${activity.time}`}
                        </>
                      }
                    />
                  </ListItem>
                  <Divider variant="inset" component="li" />
                </React.Fragment>
              ))}
            </List>
            <Box sx={{ display: 'flex', justifyContent: 'center', mt: 2 }}>
              <Button 
                variant="contained"
                sx={{
                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                  borderRadius: 3,
                  px: 3,
                  py: 1.5,
                  textTransform: 'none',
                  fontWeight: 600,
                  boxShadow: '0 4px 20px rgba(102, 126, 234, 0.3)',
                  '&:hover': {
                    background: 'linear-gradient(135deg, #764ba2 0%, #667eea 100%)',
                    transform: 'translateY(-2px)',
                    boxShadow: '0 8px 30px rgba(102, 126, 234, 0.4)',
                  }
                }}
              >
                View All Activity
              </Button>
            </Box>
          </Box>
        </Grid>

        {/* Right Column */}
        <Grid item xs={12} md={4}>
          <Box 
            sx={{ 
              mb: 4, 
              borderRadius: 4,
              background: 'linear-gradient(135deg, rgba(255,255,255,0.9) 0%, rgba(255,255,255,0.7) 100%)',
              backdropFilter: 'blur(10px)',
              border: '1px solid rgba(255,255,255,0.2)',
              boxShadow: '0 8px 32px rgba(0,0,0,0.1)',
              transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
              overflow: 'hidden',
              '&:hover': {
                transform: 'translateY(-6px)',
                boxShadow: '0 20px 60px rgba(0,0,0,0.2)',
              }
            }}
          >
            <Box sx={{ p: 4 }}>
              <Typography variant="h5" gutterBottom sx={{ fontWeight: 600, background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>CQC Assessment Progress</Typography>
              <Box sx={{ height: 250, position: 'relative', mb: 3 }}>
                <Doughnut data={overallScoreData} options={chartOptions} />
              </Box>
              <Box sx={{ mb: 3 }}>
                {cqcCategories.map((category, index) => (
                  <Box 
                    key={category.name} 
                    sx={{ 
                      display: 'flex', 
                      alignItems: 'center', 
                      mb: 2,
                      p: 2,
                      borderRadius: 2,
                      background: 'rgba(255,255,255,0.5)',
                      transition: 'all 0.2s ease',
                      '&:hover': {
                        background: 'rgba(255,255,255,0.8)',
                        transform: 'translateX(4px)',
                      }
                    }}
                  >
                    <Box
                      sx={{
                        width: 16,
                        height: 16,
                        borderRadius: '50%',
                        bgcolor: category.color,
                        mr: 2,
                        boxShadow: `0 2px 8px ${category.color}40`,
                      }}
                    />
                    <Typography variant="body1" sx={{ flexGrow: 1, fontWeight: 500 }}>
                      {category.name}
                    </Typography>
                    <Typography variant="h6" fontWeight="bold" sx={{ color: category.color }}>
                      {category.score}%
                    </Typography>
                  </Box>
                ))}
              </Box>
              <Box sx={{ display: 'flex', justifyContent: 'center' }}>
                <Button
                  component={RouterLink}
                  to="/assessment"
                  variant="contained"
                  fullWidth
                  startIcon={<AssessmentIcon />}
                  sx={{
                    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                    borderRadius: 3,
                    py: 1.5,
                    textTransform: 'none',
                    fontWeight: 600,
                    fontSize: '1.1rem',
                    boxShadow: '0 4px 20px rgba(102, 126, 234, 0.3)',
                    '&:hover': {
                      background: 'linear-gradient(135deg, #764ba2 0%, #667eea 100%)',
                      transform: 'translateY(-2px)',
                      boxShadow: '0 8px 30px rgba(102, 126, 234, 0.4)',
                    }
                  }}
                >
                  Continue Assessment
                </Button>
              </Box>
            </Box>
          </Box>

          <Box 
            sx={{ 
              borderRadius: 4,
              background: 'linear-gradient(135deg, rgba(255,255,255,0.9) 0%, rgba(255,255,255,0.7) 100%)',
              backdropFilter: 'blur(10px)',
              border: '1px solid rgba(255,255,255,0.2)',
              boxShadow: '0 8px 32px rgba(0,0,0,0.1)',
              transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
              overflow: 'hidden',
              '&:hover': {
                transform: 'translateY(-6px)',
                boxShadow: '0 20px 60px rgba(0,0,0,0.2)',
              }
            }}
          >
            <Box sx={{ p: 4 }}>
              <Typography variant="h5" gutterBottom sx={{ fontWeight: 600, background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Upcoming Tasks</Typography>
              <List dense sx={{ mb: 2 }}>
                {upcomingTasks.map((task, index) => (
                  <React.Fragment key={task.id}>
                    <ListItem 
                      sx={{
                        borderRadius: 2,
                        mb: 1,
                        background: 'rgba(255,255,255,0.5)',
                        transition: 'all 0.2s ease',
                        '&:hover': {
                          background: 'rgba(255,255,255,0.8)',
                          transform: 'translateX(4px)',
                        }
                      }}
                    >
                      <ListItemText
                        primary={
                          <Typography variant="body1" sx={{ fontWeight: 500 }}>
                            {task.task}
                          </Typography>
                        }
                        secondary={
                          <Typography variant="body2" sx={{ color: 'text.secondary', mt: 0.5 }}>
                            Due: {task.dueDate}
                          </Typography>
                        }
                      />
                      <Chip
                        label={task.priority}
                        size="small"
                        color={getPriorityColor(task.priority)}
                        variant="filled"
                        sx={{
                          fontWeight: 600,
                          boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
                        }}
                      />
                    </ListItem>
                  </React.Fragment>
                ))}
              </List>
              <Box sx={{ display: 'flex', justifyContent: 'center' }}>
                <Button 
                  variant="contained" 
                  size="medium"
                  sx={{
                    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                    borderRadius: 3,
                    px: 4,
                    py: 1.5,
                    textTransform: 'none',
                    fontWeight: 600,
                    fontSize: '1rem',
                    boxShadow: '0 4px 20px rgba(102, 126, 234, 0.3)',
                    '&:hover': {
                      background: 'linear-gradient(135deg, #764ba2 0%, #667eea 100%)',
                      transform: 'translateY(-2px)',
                      boxShadow: '0 8px 30px rgba(102, 126, 234, 0.4)',
                    }
                  }}
                >
                  Add New Task
                </Button>
              </Box>
            </Box>
          </Box>
        </Grid>
      </Grid>
    </Container>
  );
}

export default DashboardPage;