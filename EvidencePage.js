import React, { useState } from 'react';
import { 
  Container, 
  Box, 
  Paper, 
  Tabs, 
  Tab,
  Typography,
  Breadcrumbs,
  Link,
  Button,
  Grid
} from '@mui/material';
import { 
  Dashboard as DashboardIcon,
  FolderOpen as FolderIcon,
  Assessment as AssessmentIcon,
  CloudUpload as UploadIcon
} from '@mui/icons-material';
import EvidenceCollection from '../components/EvidenceCollection';
import FileUpload from '../components/FileUpload';
// Removed subscription service imports

function TabPanel(props) {
  const { children, value, index, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`evidence-tabpanel-${index}`}
      aria-labelledby={`evidence-tab-${index}`}
      {...other}
    >
      {value === index && (
        <Box sx={{ p: 0 }}>
          {children}
        </Box>
      )}
    </div>
  );
}

const EvidencePage = () => {
  const [tabValue, setTabValue] = useState(0);

  const handleTabChange = (event, newValue) => {
    setTabValue(newValue);
  };

  // Mock statistics for the evidence dashboard
  const evidenceStats = {
    total: 42,
    byCategory: {
      safe: 12,
      effective: 8,
      caring: 7,
      responsive: 6,
      wellLed: 9
    },
    byRating: {
      outstanding: 5,
      good: 28,
      requiresImprovement: 8,
      inadequate: 1
    },
    recentlyAdded: 4,
    pendingReview: 3
  };

  return (
    <Container 
      maxWidth="lg" 
      sx={{
        mt: 4, 
        mb: 4,
        minHeight: '100vh',
        position: 'relative',
        background: 'linear-gradient(135deg, #f8fafc 0%, #e2e8f0 50%, #f1f5f9 100%)',
        '&::before': {
          content: '""',
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: `
            radial-gradient(circle at 20% 80%, rgba(59, 130, 246, 0.05) 0%, transparent 50%),
            radial-gradient(circle at 80% 20%, rgba(139, 92, 246, 0.03) 0%, transparent 50%),
            radial-gradient(circle at 40% 40%, rgba(16, 185, 129, 0.02) 0%, transparent 50%)
          `,
          pointerEvents: 'none'
        }
      }}
    >
      <Box sx={{ 
        mb: 3,
        position: 'relative',
        zIndex: 1,
        '@keyframes slideInUp': {
          '0%': {
            opacity: 0,
            transform: 'translateY(30px)'
          },
          '100%': {
            opacity: 1,
            transform: 'translateY(0)'
          }
        },
        animation: 'slideInUp 0.6s ease-out'
      }}>
        <Breadcrumbs aria-label="breadcrumb" sx={{
          '& .MuiBreadcrumbs-separator': {
            color: '#64748b'
          }
        }}>
          <Link 
            color="inherit" 
            href="/dashboard" 
            underline="hover"
            sx={{
              color: '#64748b',
              transition: 'color 0.2s ease',
              '&:hover': {
                color: '#3b82f6'
              }
            }}
          >
            Dashboard
          </Link>
          <Typography 
            sx={{
              color: '#1e293b',
              fontWeight: 'bold'
            }}
          >
            Evidence Management
          </Typography>
        </Breadcrumbs>
      </Box>

      <Box sx={{ 
        mb: 4,
        position: 'relative',
        zIndex: 1,
        textAlign: 'center',
        animation: 'slideInUp 0.6s ease-out 0.2s both'
      }}>
        <Typography 
          variant="h4" 
          component="h1" 
          gutterBottom
          sx={{
            color: '#1e293b',
            fontWeight: 'bold'
          }}
        >
          Evidence Management
        </Typography>
        <Typography 
          variant="body1" 
          sx={{
            color: '#64748b',
            maxWidth: '600px',
            margin: '0 auto'
          }}
        >
          Collect, organize, and link evidence to CQC quality statements. Strong evidence is key to demonstrating compliance.
        </Typography>
      </Box>

      <Box sx={{ 
        width: '100%', 
        mb: 4,
        position: 'relative',
        zIndex: 1,
        background: 'rgba(255, 255, 255, 0.8)',
        backdropFilter: 'blur(20px)',
        borderRadius: '16px',
        border: '1px solid rgba(226, 232, 240, 0.5)',
        boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
        overflow: 'hidden',
        animation: 'slideInUp 0.6s ease-out 0.4s both'
      }}>
        <Tabs 
          value={tabValue} 
          onChange={handleTabChange} 
          aria-label="evidence tabs"
          sx={{
            '& .MuiTab-root': {
              color: '#64748b',
              textTransform: 'none',
              fontWeight: 500,
              transition: 'all 0.3s ease',
              '&:hover': {
                color: '#3b82f6',
                transform: 'translateY(-2px)'
              },
              '&.Mui-selected': {
                color: '#1e293b',
                fontWeight: 'bold'
              }
            },
            '& .MuiTabs-indicator': {
              background: 'linear-gradient(90deg, #3b82f6, #8b5cf6)',
              height: '3px',
              borderRadius: '2px'
            }
          }}
        >
          <Tab icon={<DashboardIcon />} label="Overview" />
          <Tab icon={<FolderIcon />} label="Evidence Collection" />
          <Tab icon={<AssessmentIcon />} label="Evidence Mapping" />
          <Tab icon={<UploadIcon />} label="Bulk Upload" />
        </Tabs>

        {/* Overview Tab */}
        <TabPanel value={tabValue} index={0}>
          <Box sx={{ p: 3 }}>
            <Typography 
              variant="h6" 
              gutterBottom
              sx={{
                color: '#1e293b',
                fontWeight: 'bold',
                textAlign: 'center',
                mb: 4
              }}
            >
              Evidence Dashboard
            </Typography>
            
            <Grid container spacing={3} sx={{ mb: 4 }}>
              <Grid item xs={12} sm={6} md={3}>
                <Box sx={{ 
                  p: 3, 
                  textAlign: 'center', 
                  height: '100%',
                  background: 'rgba(255, 255, 255, 0.9)',
                  backdropFilter: 'blur(20px)',
                  borderRadius: '16px',
                  border: '1px solid rgba(226, 232, 240, 0.8)',
                  boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
                  transition: 'all 0.3s ease',
                  cursor: 'pointer',
                  '@keyframes float': {
                    '0%, 100%': { transform: 'translateY(0px)' },
                    '50%': { transform: 'translateY(-10px)' }
                  },
                  animation: 'float 3s ease-in-out infinite',
                  '&:hover': {
                    transform: 'translateY(-5px) scale(1.02)',
                    boxShadow: '0 12px 40px rgba(0, 0, 0, 0.2)'
                  }
                }}>
                  <Typography 
                    variant="h3" 
                    sx={{
                      color: '#1e293b',
                      fontWeight: 'bold'
                    }}
                  >
                    {evidenceStats.total}
                  </Typography>
                  <Typography 
                    variant="body2" 
                    sx={{
                        color: '#64748b',
                        fontWeight: 600
                      }}
                  >
                    Total Evidence Items
                  </Typography>
                </Box>
              </Grid>
              <Grid item xs={12} sm={6} md={3}>
                <Box sx={{ 
                   p: 3, 
                   textAlign: 'center', 
                   height: '100%',
                   background: 'rgba(255, 255, 255, 0.9)',
                   backdropFilter: 'blur(20px)',
                   borderRadius: '16px',
                   border: '1px solid rgba(226, 232, 240, 0.8)',
                   boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
                   transition: 'all 0.3s ease',
                   cursor: 'pointer',
                   animation: 'float 3s ease-in-out infinite 0.5s',
                   '&:hover': {
                     transform: 'translateY(-5px) scale(1.02)',
                     boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)'
                   }
                 }}>
                   <Typography 
                     variant="h3" 
                     sx={{
                       color: '#10b981',
                       fontWeight: 'bold'
                     }}
                   >
                     {evidenceStats.byRating.good}
                   </Typography>
                   <Typography 
                     variant="body2" 
                     sx={{
                        color: '#64748b',
                        fontWeight: 600
                      }}
                   >
                     Good Evidence Items
                   </Typography>
                 </Box>
              </Grid>
              <Grid item xs={12} sm={6} md={3}>
                <Box sx={{ 
                    p: 3, 
                    textAlign: 'center', 
                    height: '100%',
                    background: 'rgba(255, 255, 255, 0.9)',
                    backdropFilter: 'blur(20px)',
                    borderRadius: '16px',
                    border: '1px solid rgba(226, 232, 240, 0.8)',
                    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
                    transition: 'all 0.3s ease',
                    cursor: 'pointer',
                    animation: 'float 3s ease-in-out infinite 1s',
                    '&:hover': {
                      transform: 'translateY(-5px) scale(1.02)',
                      boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)'
                    }
                  }}>
                    <Typography 
                      variant="h3" 
                      sx={{
                        color: '#f59e0b',
                        fontWeight: 'bold'
                      }}
                    >
                      {evidenceStats.byRating.requiresImprovement}
                    </Typography>
                    <Typography 
                      variant="body2" 
                      sx={{
                        color: '#64748b',
                        fontWeight: 600
                      }}
                    >
                      Requires Improvement
                    </Typography>
                  </Box>
              </Grid>
              <Grid item xs={12} sm={6} md={3}>
                <Box sx={{ 
                    p: 3, 
                    textAlign: 'center', 
                    height: '100%',
                    background: 'rgba(255, 255, 255, 0.9)',
                    backdropFilter: 'blur(20px)',
                    borderRadius: '16px',
                    border: '1px solid rgba(226, 232, 240, 0.8)',
                    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
                    transition: 'all 0.3s ease',
                    cursor: 'pointer',
                    animation: 'float 3s ease-in-out infinite 1.5s',
                    '&:hover': {
                      transform: 'translateY(-5px) scale(1.02)',
                      boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)'
                    }
                  }}>
                    <Typography 
                      variant="h3" 
                      sx={{
                        color: '#3b82f6',
                        fontWeight: 'bold'
                      }}
                    >
                      {evidenceStats.pendingReview}
                    </Typography>
                    <Typography 
                      variant="body2" 
                      sx={{
                        color: '#64748b',
                        fontWeight: 600
                      }}
                    >
                      Pending Review
                    </Typography>
                  </Box>
              </Grid>
            </Grid>

            <Typography 
              variant="h6" 
              gutterBottom
              sx={{
                color: '#1e293b',
                fontWeight: 'bold',
                textAlign: 'center',
                mb: 3
              }}
            >
              Evidence by CQC Category
            </Typography>
            <Grid container spacing={2} sx={{ mb: 4 }}>
              <Grid item xs={12} sm={4} md={2.4}>
                <Box sx={{ 
                  p: 2.5, 
                  textAlign: 'center',
                  background: 'rgba(255, 255, 255, 0.9)',
                  backdropFilter: 'blur(20px)',
                  borderRadius: '12px',
                  border: '1px solid rgba(226, 232, 240, 0.8)',
                  boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
                  transition: 'all 0.3s ease',
                  cursor: 'pointer',
                  '&:hover': {
                    transform: 'translateY(-3px) scale(1.02)',
                    boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
                    border: '1px solid rgba(16, 185, 129, 0.5)'
                  }
                }}>
                  <Typography 
                    variant="h6" 
                    sx={{
                      color: '#10b981',
                      fontWeight: 'bold'
                    }}
                  >
                    {evidenceStats.byCategory.safe}
                  </Typography>
                  <Typography 
                    variant="body2"
                    sx={{
                      color: '#64748b',
                      fontWeight: 500
                    }}
                  >
                    Safe
                  </Typography>
                </Box>
              </Grid>
              <Grid item xs={12} sm={4} md={2.4}>
                <Box sx={{ 
                  p: 2.5, 
                  textAlign: 'center',
                  background: 'rgba(255, 255, 255, 0.08)',
                  backdropFilter: 'blur(20px)',
                  borderRadius: '12px',
                  border: '1px solid rgba(255, 255, 255, 0.15)',
                  boxShadow: '0 8px 32px rgba(0, 0, 0, 0.3)',
                  transition: 'all 0.3s ease',
                  cursor: 'pointer',
                  '&:hover': {
                    transform: 'translateY(-3px) scale(1.02)',
                    boxShadow: '0 12px 40px rgba(0, 0, 0, 0.4)',
                    border: '1px solid rgba(33, 150, 243, 0.5)'
                  }
                }}>
                  <Typography 
                    variant="h6" 
                    sx={{
                      color: '#2196f3',
                      fontWeight: 'bold',
                      textShadow: '0 2px 4px rgba(0,0,0,0.2)'
                    }}
                  >
                    {evidenceStats.byCategory.effective}
                  </Typography>
                  <Typography 
                    variant="body2"
                    sx={{
                      color: '#ffffff',
                      textShadow: '0 1px 2px rgba(0,0,0,0.5)',
                      fontWeight: 500
                    }}
                  >
                    Effective
                  </Typography>
                </Box>
              </Grid>
              <Grid item xs={12} sm={4} md={2.4}>
                <Box sx={{ 
                  p: 2.5, 
                  textAlign: 'center',
                  background: 'rgba(255, 255, 255, 0.08)',
                  backdropFilter: 'blur(20px)',
                  borderRadius: '12px',
                  border: '1px solid rgba(255, 255, 255, 0.15)',
                  boxShadow: '0 8px 32px rgba(0, 0, 0, 0.3)',
                  transition: 'all 0.3s ease',
                  cursor: 'pointer',
                  '&:hover': {
                    transform: 'translateY(-3px) scale(1.02)',
                    boxShadow: '0 12px 40px rgba(0, 0, 0, 0.4)',
                    border: '1px solid rgba(156, 39, 176, 0.5)'
                  }
                }}>
                  <Typography 
                    variant="h6" 
                    sx={{
                      color: '#9c27b0',
                      fontWeight: 'bold',
                      textShadow: '0 2px 4px rgba(0,0,0,0.2)'
                    }}
                  >
                    {evidenceStats.byCategory.caring}
                  </Typography>
                  <Typography 
                    variant="body2"
                    sx={{
                      color: '#ffffff',
                      textShadow: '0 1px 2px rgba(0,0,0,0.5)',
                      fontWeight: 500
                    }}
                  >
                    Caring
                  </Typography>
                </Box>
              </Grid>
              <Grid item xs={12} sm={6} md={2.4}>
                <Box sx={{ 
                  p: 2.5, 
                  textAlign: 'center',
                  background: 'rgba(255, 255, 255, 0.08)',
                  backdropFilter: 'blur(20px)',
                  borderRadius: '12px',
                  border: '1px solid rgba(255, 255, 255, 0.15)',
                  boxShadow: '0 8px 32px rgba(0, 0, 0, 0.3)',
                  transition: 'all 0.3s ease',
                  cursor: 'pointer',
                  '&:hover': {
                    transform: 'translateY(-3px) scale(1.02)',
                    boxShadow: '0 12px 40px rgba(0, 0, 0, 0.4)',
                    border: '1px solid rgba(255, 152, 0, 0.5)'
                  }
                }}>
                  <Typography 
                    variant="h6" 
                    sx={{
                      color: '#ff9800',
                      fontWeight: 'bold',
                      textShadow: '0 2px 4px rgba(0,0,0,0.2)'
                    }}
                  >
                    {evidenceStats.byCategory.responsive}
                  </Typography>
                  <Typography 
                    variant="body2"
                    sx={{
                      color: '#ffffff',
                      textShadow: '0 1px 2px rgba(0,0,0,0.5)',
                      fontWeight: 500
                    }}
                  >
                    Responsive
                  </Typography>
                </Box>
              </Grid>
              <Grid item xs={12} sm={6} md={2.4}>
                <Box sx={{ 
                  p: 2.5, 
                  textAlign: 'center',
                  background: 'rgba(255, 255, 255, 0.08)',
                  backdropFilter: 'blur(20px)',
                  borderRadius: '12px',
                  border: '1px solid rgba(255, 255, 255, 0.15)',
                  boxShadow: '0 8px 32px rgba(0, 0, 0, 0.3)',
                  transition: 'all 0.3s ease',
                  cursor: 'pointer',
                  '&:hover': {
                    transform: 'translateY(-3px) scale(1.02)',
                    boxShadow: '0 12px 40px rgba(0, 0, 0, 0.4)',
                    border: '1px solid rgba(121, 85, 72, 0.5)'
                  }
                }}>
                  <Typography 
                    variant="h6" 
                    sx={{
                      color: '#795548',
                      fontWeight: 'bold',
                      textShadow: '0 2px 4px rgba(0,0,0,0.2)'
                    }}
                  >
                    {evidenceStats.byCategory.wellLed}
                  </Typography>
                  <Typography 
                    variant="body2"
                    sx={{
                      color: '#ffffff',
                      textShadow: '0 1px 2px rgba(0,0,0,0.5)',
                      fontWeight: 500
                    }}
                  >
                    Well-led
                  </Typography>
                </Box>
              </Grid>
            </Grid>

            <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4, flexWrap: 'wrap', gap: 2 }}>
              <Button 
                variant="contained" 
                onClick={() => setTabValue(1)}
                sx={{
                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                  color: 'white',
                  fontWeight: 'bold',
                  px: 4,
                  py: 1.5,
                  borderRadius: '25px',
                  textTransform: 'none',
                  boxShadow: '0 4px 15px rgba(102, 126, 234, 0.4)',
                  border: '1px solid rgba(255, 255, 255, 0.2)',
                  backdropFilter: 'blur(10px)',
                  transition: 'all 0.3s ease',
                  '&:hover': {
                    transform: 'translateY(-2px) scale(1.05)',
                    boxShadow: '0 8px 25px rgba(102, 126, 234, 0.6)',
                    background: 'linear-gradient(135deg, #764ba2 0%, #667eea 100%)'
                  }
                }}
              >
                View All Evidence
              </Button>
              <Button 
                variant="outlined" 
                onClick={() => setTabValue(3)}
                sx={{
                  color: 'white',
                  borderColor: 'rgba(255, 255, 255, 0.3)',
                  fontWeight: 'bold',
                  px: 4,
                  py: 1.5,
                  borderRadius: '25px',
                  textTransform: 'none',
                  background: 'rgba(255, 255, 255, 0.1)',
                  backdropFilter: 'blur(10px)',
                  transition: 'all 0.3s ease',
                  '&:hover': {
                    transform: 'translateY(-2px) scale(1.05)',
                    borderColor: 'rgba(255, 255, 255, 0.6)',
                    background: 'rgba(255, 255, 255, 0.2)',
                    boxShadow: '0 8px 25px rgba(255, 255, 255, 0.2)'
                  }
                }}
              >
                Upload New Evidence
              </Button>
              <Button 
                component={Link}
                href="/assessment"
                startIcon={<AssessmentIcon />}
                sx={{
                  color: 'white',
                  borderColor: 'rgba(255, 255, 255, 0.3)',
                  fontWeight: 'bold',
                  px: 4,
                  py: 1.5,
                  borderRadius: '25px',
                  textTransform: 'none',
                  background: 'rgba(255, 255, 255, 0.1)',
                  backdropFilter: 'blur(10px)',
                  border: '1px solid rgba(255, 255, 255, 0.3)',
                  transition: 'all 0.3s ease',
                  '&:hover': {
                    transform: 'translateY(-2px) scale(1.05)',
                    borderColor: 'rgba(255, 255, 255, 0.6)',
                    background: 'rgba(255, 255, 255, 0.2)',
                    boxShadow: '0 8px 25px rgba(255, 255, 255, 0.2)'
                  }
                }}
              >
                Go to Assessment
              </Button>
            </Box>
          </Box>
        </TabPanel>

        {/* Evidence Collection Tab */}
        <TabPanel value={tabValue} index={1}>
          <EvidenceCollection />
        </TabPanel>

        {/* Evidence Mapping Tab */}
        <TabPanel value={tabValue} index={2}>
          <Box sx={{ p: 3 }}>
            <Typography variant="h6" gutterBottom>Evidence Mapping</Typography>
            <Typography variant="body1" color="text.secondary" paragraph>
              Map your evidence directly to CQC quality statements to demonstrate compliance.
            </Typography>
            
            <Grid container spacing={2} sx={{ mb: 3 }}>
              <Grid item xs={12} sm={6} md={2.4}>
                <Paper sx={{ p: 2, textAlign: 'center', bgcolor: 'rgba(76, 175, 80, 0.1)' }}>
                  <Typography variant="h6" color="success.main">{evidenceStats.byCategory.safe}</Typography>
                  <Typography variant="body2">Safe</Typography>
                  <Button size="small" sx={{ mt: 1 }} component={Link} href="/assessment">
                    View in Assessment
                  </Button>
                </Paper>
              </Grid>
              <Grid item xs={12} sm={6} md={2.4}>
                <Paper sx={{ p: 2, textAlign: 'center', bgcolor: 'rgba(33, 150, 243, 0.1)' }}>
                  <Typography variant="h6" color="info.main">{evidenceStats.byCategory.effective}</Typography>
                  <Typography variant="body2">Effective</Typography>
                  <Button size="small" sx={{ mt: 1 }} component={Link} href="/assessment">
                    View in Assessment
                  </Button>
                </Paper>
              </Grid>
              <Grid item xs={12} sm={6} md={2.4}>
                <Paper sx={{ p: 2, textAlign: 'center', bgcolor: 'rgba(156, 39, 176, 0.1)' }}>
                  <Typography variant="h6" color="secondary.main">{evidenceStats.byCategory.caring}</Typography>
                  <Typography variant="body2">Caring</Typography>
                  <Button size="small" sx={{ mt: 1 }} component={Link} href="/assessment">
                    View in Assessment
                  </Button>
                </Paper>
              </Grid>
              <Grid item xs={12} sm={6} md={2.4}>
                <Paper sx={{ p: 2, textAlign: 'center', bgcolor: 'rgba(255, 152, 0, 0.1)' }}>
                  <Typography variant="h6" color="warning.main">{evidenceStats.byCategory.responsive}</Typography>
                  <Typography variant="body2">Responsive</Typography>
                  <Button size="small" sx={{ mt: 1 }} component={Link} href="/assessment">
                    View in Assessment
                  </Button>
                </Paper>
              </Grid>
              <Grid item xs={12} sm={6} md={2.4}>
                <Paper sx={{ p: 2, textAlign: 'center', bgcolor: 'rgba(121, 85, 72, 0.1)' }}>
                  <Typography variant="h6" sx={{ color: '#795548' }}>{evidenceStats.byCategory.wellLed}</Typography>
                  <Typography variant="body2">Well-led</Typography>
                  <Button size="small" sx={{ mt: 1 }} component={Link} href="/assessment">
                    View in Assessment
                  </Button>
                </Paper>
              </Grid>
            </Grid>
            
            <Box sx={{ textAlign: 'center', mt: 3 }}>
              <Button 
                variant="contained" 
                color="primary"
                component={Link}
                href="/assessment"
                startIcon={<AssessmentIcon />}
              >
                Start Quality Assessment
              </Button>
            </Box>
          </Box>
        </TabPanel>

        {/* Bulk Upload Tab */}
        <TabPanel value={tabValue} index={3}>
            <Box sx={{ p: 3 }}>
              <Typography variant="h6" gutterBottom>Bulk Evidence Upload</Typography>
              <Typography variant="body1" color="text.secondary" paragraph>
                Upload multiple evidence items at once. Files will be automatically processed and made available for linking to quality statements.
              </Typography>
              
              <Grid container spacing={3}>
              <Grid item xs={12} md={8}>
                <FileUpload
                  onUploadComplete={(files) => {
                    console.log('Bulk upload completed:', files);
                    // Handle successful bulk upload
                  }}
                  onUploadError={(error) => {
                    console.error('Bulk upload error:', error);
                  }}
                  acceptedFileTypes=".pdf,.doc,.docx,.jpg,.jpeg,.png,.txt,.csv,.xlsx"
                  maxFiles={20}
                  maxFileSize={25 * 1024 * 1024} // 25MB
                  showPreview={true}
                  metadata={{
                    uploadType: 'bulk',
                    category: 'evidence'
                  }}
                />
              </Grid>
              <Grid item xs={12} md={4}>
                <Paper variant="outlined" sx={{ p: 2 }}>
                  <Typography variant="subtitle2" gutterBottom>
                    Supported File Types
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    • PDF documents (.pdf)<br/>
                    • Word documents (.doc, .docx)<br/>
                    • Images (.jpg, .jpeg, .png)<br/>
                    • Text files (.txt)<br/>
                    • Spreadsheets (.csv, .xlsx)
                  </Typography>
                  <Typography variant="subtitle2" sx={{ mt: 2 }} gutterBottom>
                    Upload Limits
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    • Maximum 20 files per upload<br/>
                    • Maximum 25MB per file<br/>
                    • Files are automatically scanned
                  </Typography>
                </Paper>
              </Grid>
            </Grid>
            </Box>
        </TabPanel>
      </Box>
    </Container>
  );
};

export default EvidencePage;