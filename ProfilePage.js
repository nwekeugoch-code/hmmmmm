import React, { useState, useEffect } from 'react';
import { Link as RouterLink } from 'react-router-dom';
import {
  Container,
  Paper,
  Typography,
  Avatar,
  Box,
  Grid,
  TextField,
  Button,
  Divider,
  Alert,
  CircularProgress,
  MenuItem,
  Card,
  CardContent,
  CardActions,
  IconButton,
  Tooltip,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Tab,
  Tabs,
  Chip
} from '@mui/material';
import {
  AccountCircle as AccountCircleIcon,
  Business as BusinessIcon,
  Palette as PaletteIcon,
  Upload as UploadIcon,
  Delete as DeleteIcon,
  Edit as EditIcon
} from '@mui/icons-material';
import { useAuth } from '../context/AuthContext';
import { useBrandingTheme } from '../context/BrandingThemeContext';
import { brandingService } from '../services/brandingService';
// Subscription service removed

const ProfilePage = () => {
  const { currentUser: user, updateProfile, loading: authLoading, error: authError } = useAuth();
  const { refreshBranding } = useBrandingTheme();
  
  // Debug logging

  const [tabValue, setTabValue] = useState(0);
  // Subscription state removed
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    organizationType: '',
    jobTitle: '',
    phoneNumber: ''
  });
  const [organizationData, setOrganizationData] = useState({
    name: '',
    description: '',
    website: '',
    address: '',
    phone: '',
    email: ''
  });
  const [brandingData, setBrandingData] = useState({
    primary_color: '#1976d2',
    secondary_color: '#dc004e',
    accent_color: '#f57c00',
    background_color: '#ffffff',
    text_color: '#333333',
    report_header_text: '',
    report_footer_text: '',
    watermark_text: '',
    show_logo_in_reports: true,
    show_logo_in_header: true,
    logo_url: '',
    logo_dark_url: '',
    favicon_url: ''
  });
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [isEditingOrg, setIsEditingOrg] = useState(false);
  const [isEditingBranding, setIsEditingBranding] = useState(false);
  const [logoUploadDialog, setLogoUploadDialog] = useState(false);
  const [logoType, setLogoType] = useState('logo');
  const [userOrganization, setUserOrganization] = useState(null);
  const [organizationBranding, setOrganizationBranding] = useState(null);

  const organizationTypes = [
    'Care Home',
    'Domiciliary Care',
    'Hospital',
    'Primary Care',
    'Independent Healthcare',
    'Other',
  ];

  useEffect(() => {
    if (user) {
      setFormData({
        firstName: user.user_metadata?.firstName || user.user_metadata?.first_name || '',
        lastName: user.user_metadata?.lastName || user.user_metadata?.last_name || '',
        email: user.email || '',
        organizationType: user.user_metadata?.organizationType || '',
        jobTitle: user.user_metadata?.jobTitle || '',
        phoneNumber: user.user_metadata?.phoneNumber || ''
      });
      loadOrganizationData();
    }
  }, [user]);

  // Subscription loading removed

  const loadOrganizationData = async () => {
    try {
      const branding = await brandingService.getCurrentUserBranding();
      if (branding) {
        setOrganizationBranding(branding);
        setBrandingData({
          primary_color: branding.primary_color || '#1976d2',
          secondary_color: branding.secondary_color || '#dc004e',
          accent_color: branding.accent_color || '#f57c00',
          background_color: branding.background_color || '#ffffff',
          text_color: branding.text_color || '#333333',
          report_header_text: branding.report_header_text || '',
          report_footer_text: branding.report_footer_text || '',
          watermark_text: branding.watermark_text || '',
          show_logo_in_reports: branding.show_logo_in_reports ?? true,
          show_logo_in_header: branding.show_logo_in_header ?? true,
          logo_url: branding.logo_url || '',
          logo_dark_url: branding.logo_dark_url || '',
          favicon_url: branding.favicon_url || ''
        });

        // Load organization data
        if (branding.organization_id) {
          const org = await brandingService.getOrganization(branding.organization_id);
          if (org) {
            setUserOrganization(org);
            setOrganizationData({
              name: org.name || '',
              description: org.description || '',
              website: org.website || '',
              address: org.address || '',
              phone: org.phone || '',
              email: org.email || ''
            });
          }
        }
      }
    } catch (error) {
      console.error('Error loading organization data:', error);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleOrganizationChange = (e) => {
    const { name, value } = e.target;
    setOrganizationData({
      ...organizationData,
      [name]: value,
    });
  };

  const handleBrandingChange = (e) => {
    const { name, value, type, checked } = e.target;
    setBrandingData({
      ...brandingData,
      [name]: type === 'checkbox' ? checked : value,
    });
  };

  const handleLogoUpload = async (file) => {
    if (!userOrganization) {
      setError('No organization found. Please create an organization first.');
      return;
    }

    setLoading(true);
    try {
      const result = await brandingService.uploadLogo(userOrganization.id, file, logoType);
      setBrandingData({
        ...brandingData,
        [`${logoType}_url`]: result.url
      });
      setSuccess(`${logoType === 'logo' ? 'Logo' : logoType === 'logo_dark' ? 'Dark logo' : 'Favicon'} uploaded successfully`);
      setLogoUploadDialog(false);
      await loadOrganizationData(); // Refresh data
    } catch (error) {
      setError(error.message || 'Failed to upload logo');
    } finally {
      setLoading(false);
    }
  };

  const handleLogoDelete = async (type) => {
    if (!userOrganization) return;

    setLoading(true);
    try {
      await brandingService.deleteLogo(userOrganization.id, type);
      setBrandingData({
        ...brandingData,
        [`${type}_url`]: ''
      });
      setSuccess(`${type === 'logo' ? 'Logo' : type === 'logo_dark' ? 'Dark logo' : 'Favicon'} deleted successfully`);
      await loadOrganizationData(); // Refresh data
    } catch (error) {
      setError(error.message || 'Failed to delete logo');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');

    try {
      await updateProfile(formData);
      setSuccess('Profile updated successfully');
      setIsEditing(false);
    } catch (err) {
      setError(err.message || 'Failed to update profile');
    } finally {
      setLoading(false);
    }
  };

  const handleOrganizationSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');

    try {
      if (userOrganization) {
        await brandingService.updateOrganization(userOrganization.id, organizationData);
        setSuccess('Organization updated successfully');
      } else {
        const newOrg = await brandingService.createOrganization(organizationData);
        setUserOrganization(newOrg);
        setSuccess('Organization created successfully');
      }
      setIsEditingOrg(false);
      await loadOrganizationData();
    } catch (err) {
      setError(err.message || 'Failed to save organization');
    } finally {
      setLoading(false);
    }
  };

  const handleBrandingSubmit = async (e) => {
    e.preventDefault();
    if (!userOrganization) {
      setError('Please create an organization first');
      return;
    }

    setLoading(true);
    setError('');
    setSuccess('');

    try {
      await brandingService.updateBranding(userOrganization.id, brandingData);
      setSuccess('Branding updated successfully');
      setIsEditingBranding(false);
      await loadOrganizationData();
      
      // Refresh the branding theme context
      refreshBranding();
      
      // Apply branding to current page
      const updatedBranding = await brandingService.getBranding(userOrganization.id);
      brandingService.applyBrandingToDocument(updatedBranding);
    } catch (err) {
      setError(err.message || 'Failed to update branding');
    } finally {
      setLoading(false);
    }
  };

  if (authLoading) {
    return (
      <Container maxWidth="md" sx={{ mt: 4, mb: 4 }}>
        <Box display="flex" flexDirection="column" justifyContent="center" alignItems="center" minHeight="50vh">
          <CircularProgress sx={{ mb: 2 }} />
          <Typography variant="body2" color="text.secondary">
            Authenticating...
          </Typography>
        </Box>
      </Container>
    );
  }

  if (!user) {
    return (
      <Box
        sx={{
          minHeight: '100vh',
          background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <Container maxWidth="sm">
          <Paper
            elevation={8}
            sx={{
              p: 4,
              borderRadius: 3,
              textAlign: 'center',
              background: 'rgba(255, 255, 255, 0.95)',
              backdropFilter: 'blur(10px)',
            }}
          >
            <AccountCircleIcon sx={{ fontSize: 64, color: 'primary.main', mb: 2 }} />
            <Typography variant="h4" gutterBottom sx={{ fontWeight: 600, color: 'text.primary' }}>
              Profile Access Required
            </Typography>
            <Typography variant="body1" color="text.secondary" sx={{ mb: 4, lineHeight: 1.6 }}>
              Please log in to access your profile and manage your account settings.
            </Typography>
            <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center' }}>
              <Button 
                variant="contained" 
                size="large"
                href="/login"
                sx={{ 
                  px: 4, 
                  py: 1.5,
                  borderRadius: 2,
                  textTransform: 'none',
                  fontSize: '1.1rem'
                }}
              >
                Sign In
              </Button>
              <Button 
                variant="outlined" 
                size="large"
                href="/register"
                sx={{ 
                  px: 4, 
                  py: 1.5,
                  borderRadius: 2,
                  textTransform: 'none',
                  fontSize: '1.1rem'
                }}
              >
                Create Account
              </Button>
            </Box>
          </Paper>
        </Container>
      </Box>
    );
  }

  return (
    <Box
      sx={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%)',
        position: 'relative',
      }}
    >
      <Container maxWidth="md" sx={{ pt: 4, pb: 4, position: 'relative', zIndex: 1 }}>
        <Paper 
          elevation={3} 
          sx={{ 
            p: 4, 
            background: 'rgba(255, 255, 255, 0.9)',
            border: '1px solid rgba(226, 232, 240, 0.8)',
            borderRadius: 3,
            boxShadow: '0 10px 25px rgba(59, 130, 246, 0.1)',
            animation: 'fadeInUp 0.6s ease-out',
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
          <Box display="flex" alignItems="center" mb={4}>
            <Avatar 
              sx={{ 
                width: 80, 
                height: 80, 
                mr: 3, 
                background: 'linear-gradient(45deg, #3b82f6 0%, #1d4ed8 100%)',
                color: 'white',
                fontSize: '2rem',
                fontWeight: 'bold',
                boxShadow: '0 8px 32px rgba(59, 130, 246, 0.3)',
              }}
            >
              <AccountCircleIcon fontSize="large" />
            </Avatar>
            <Box>
              <Typography 
                variant="h4" 
                gutterBottom
                sx={{
                  color: '#1e293b',
                  fontWeight: 700,
                }}
              >
                {user.user_metadata?.firstName || user.user_metadata?.first_name || 'User'} {user.user_metadata?.lastName || user.user_metadata?.last_name || ''}
              </Typography>
              <Typography 
                variant="body1" 
                sx={{
                  color: '#64748b',
                  fontSize: '1.1rem',
                }}
              >
                {user.email}
              </Typography>
            </Box>
          </Box>

          {(success || error || authError) && (
            <Box 
              mb={3}
              sx={{
                animation: 'slideInDown 0.4s ease-out',
                '@keyframes slideInDown': {
                  '0%': {
                    opacity: 0,
                    transform: 'translateY(-20px)',
                  },
                  '100%': {
                    opacity: 1,
                    transform: 'translateY(0)',
                  },
                },
              }}
            >
              {success && (
                <Alert 
                  severity="success" 
                  sx={{
                    backgroundColor: 'rgba(76, 175, 80, 0.1)',
                    border: '1px solid rgba(76, 175, 80, 0.3)',
                    color: '#4caf50',
                    borderRadius: 2,
                    '& .MuiAlert-icon': {
                      color: '#4caf50',
                    },
                  }}
                >
                  {success}
                </Alert>
              )}
              {(error || authError) && (
                <Alert 
                  severity="error" 
                  sx={{
                    backgroundColor: 'rgba(244, 67, 54, 0.1)',
                    border: '1px solid rgba(244, 67, 54, 0.3)',
                    color: '#ff6b6b',
                    borderRadius: 2,
                    '& .MuiAlert-icon': {
                      color: '#ff6b6b',
                    },
                  }}
                >
                  {error || authError}
                </Alert>
              )}
            </Box>
          )}

          <Tabs 
            value={tabValue} 
            onChange={(e, newValue) => setTabValue(newValue)} 
            sx={{ 
              mb: 3,
              '& .MuiTab-root': {
                color: 'rgba(255, 255, 255, 0.7)',
                textTransform: 'none',
                fontWeight: 600,
                '&.Mui-selected': {
                  color: '#667eea',
                },
              },
              '& .MuiTabs-indicator': {
                backgroundColor: '#667eea',
                height: 3,
                borderRadius: 2,
              },
            }}
          >
          <Tab label="Personal Information" />
          <Tab label="Organization" icon={<BusinessIcon />} />
          <Tab label="Branding" icon={<PaletteIcon />} />
        </Tabs>

        {/* Personal Information Tab */}
        {tabValue === 0 && (
          <Box component="form" onSubmit={handleSubmit}>
            <Typography 
              variant="h6" 
              gutterBottom
              sx={{
                mt: 2,
                color: '#1e293b',
                fontWeight: 600,
                mb: 2,
                display: 'flex',
                alignItems: 'center',
              }}
            >
              Personal Information
              {!isEditing && (
                <Button 
                  variant="outlined" 
                  size="small" 
                  sx={{ 
                    ml: 2,
                    color: '#3b82f6',
                    borderColor: '#3b82f6',
                    '&:hover': {
                      borderColor: '#2563eb',
                      backgroundColor: 'rgba(59, 130, 246, 0.1)',
                    },
                  }}
                  onClick={() => setIsEditing(true)}
                >
                  Edit
                </Button>
              )}
            </Typography>
            <Divider 
              sx={{ 
                mb: 3,
                borderColor: '#e2e8f0',
              }} 
            />

          <Grid container spacing={3}>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="First Name"
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleChange}
                  disabled={!isEditing}
                  required
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      backgroundColor: '#ffffff',
                      borderRadius: 2,
                      '& fieldset': {
                        borderColor: '#e2e8f0',
                        transition: 'border-color 0.3s ease',
                      },
                      '&:hover fieldset': {
                        borderColor: '#cbd5e1',
                      },
                      '&.Mui-focused fieldset': {
                        borderColor: '#3b82f6',
                      },
                    },
                    '& .MuiInputLabel-root': {
                      color: '#64748b',
                      '&.Mui-focused': {
                        color: '#3b82f6',
                      },
                    },
                    '& .MuiOutlinedInput-input': {
                      color: '#1e293b',
                    },
                  }}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Last Name"
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleChange}
                  disabled={!isEditing}
                  required
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      backgroundColor: '#ffffff',
                      borderRadius: 2,
                      '& fieldset': {
                        borderColor: '#e2e8f0',
                        transition: 'border-color 0.3s ease',
                      },
                      '&:hover fieldset': {
                        borderColor: '#cbd5e1',
                      },
                      '&.Mui-focused fieldset': {
                        borderColor: '#3b82f6',
                      },
                    },
                    '& .MuiInputLabel-root': {
                      color: '#64748b',
                      '&.Mui-focused': {
                        color: '#3b82f6',
                      },
                    },
                    '& .MuiOutlinedInput-input': {
                      color: '#1e293b',
                    },
                  }}
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Email Address"
                  name="email"
                  value={formData.email}
                  disabled
                  helperText="Email cannot be changed"
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      backgroundColor: '#f8fafc',
                      borderRadius: 2,
                      '& fieldset': {
                        borderColor: '#e2e8f0',
                      },
                    },
                    '& .MuiInputLabel-root': {
                      color: '#94a3b8',
                    },
                    '& .MuiOutlinedInput-input': {
                      color: '#64748b',
                    },
                    '& .MuiFormHelperText-root': {
                      color: '#94a3b8',
                    },
                  }}
                />
              </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                select
                fullWidth
                label="Organization Type"
                name="organizationType"
                value={formData.organizationType}
                onChange={handleChange}
                disabled={!isEditing}
                sx={{
                  '& .MuiOutlinedInput-root': {
                    backgroundColor: '#ffffff',
                    borderRadius: 2,
                    '& fieldset': {
                      borderColor: '#e2e8f0',
                    },
                    '&:hover fieldset': {
                      borderColor: '#cbd5e1',
                    },
                    '&.Mui-focused fieldset': {
                      borderColor: '#3b82f6',
                    },
                  },
                  '& .MuiInputLabel-root': {
                    color: '#64748b',
                  },
                  '& .MuiOutlinedInput-input': {
                    color: '#1e293b',
                  },
                }}
              >
                {organizationTypes.map((option) => (
                  <MenuItem key={option} value={option}>
                    {option}
                  </MenuItem>
                ))}
              </TextField>
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Job Title"
                name="jobTitle"
                value={formData.jobTitle}
                onChange={handleChange}
                disabled={!isEditing}
                sx={{
                  '& .MuiOutlinedInput-root': {
                    backgroundColor: '#ffffff',
                    borderRadius: 2,
                    '& fieldset': {
                      borderColor: '#e2e8f0',
                    },
                    '&:hover fieldset': {
                      borderColor: '#cbd5e1',
                    },
                    '&.Mui-focused fieldset': {
                      borderColor: '#3b82f6',
                    },
                  },
                  '& .MuiInputLabel-root': {
                    color: '#64748b',
                  },
                  '& .MuiOutlinedInput-input': {
                    color: '#1e293b',
                  },
                }}
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Phone Number"
                name="phoneNumber"
                value={formData.phoneNumber}
                onChange={handleChange}
                disabled={!isEditing}
                sx={{
                  '& .MuiOutlinedInput-root': {
                    backgroundColor: '#ffffff',
                    borderRadius: 2,
                    '& fieldset': {
                      borderColor: '#e2e8f0',
                    },
                    '&:hover fieldset': {
                      borderColor: '#cbd5e1',
                    },
                    '&.Mui-focused fieldset': {
                      borderColor: '#3b82f6',
                    },
                  },
                  '& .MuiInputLabel-root': {
                    color: '#64748b',
                  },
                  '& .MuiOutlinedInput-input': {
                    color: '#1e293b',
                  },
                }}
              />
            </Grid>
          </Grid>

          {isEditing && (
            <Box sx={{ mt: 3, display: 'flex', justifyContent: 'flex-end' }}>
              <Button 
                variant="outlined" 
                sx={{ mr: 2 }}
                onClick={() => {
                  setIsEditing(false);
                  // Reset form data to original user data
                  if (user) {
                    setFormData({
                      firstName: user.firstName || '',
                      lastName: user.lastName || '',
                      email: user.email || '',
                      organizationType: user.organizationType || '',
                      jobTitle: user.jobTitle || '',
                      phoneNumber: user.phoneNumber || ''
                    });
                  }
                }}
              >
                Cancel
              </Button>
              <Button 
                type="submit" 
                variant="contained"
                disabled={loading || authLoading}
              >
                {(loading || authLoading) ? 'Saving...' : 'Save Changes'}
              </Button>
            </Box>
          )}
          </Box>
        )}

        {/* Organization Tab */}
        {tabValue === 1 && (
          <Box component="form" onSubmit={handleOrganizationSubmit}>
            <Typography variant="h6" gutterBottom sx={{ mt: 2, color: '#1e293b' }}>
              Organization Information
              {!isEditingOrg && (
                <Button 
                  variant="outlined" 
                  size="small" 
                  sx={{ 
                    ml: 2,
                    color: '#3b82f6',
                    borderColor: '#3b82f6',
                    '&:hover': {
                      borderColor: '#2563eb',
                      backgroundColor: 'rgba(59, 130, 246, 0.1)',
                    },
                  }}
                  onClick={() => setIsEditingOrg(true)}
                >
                  {userOrganization ? 'Edit' : 'Create Organization'}
                </Button>
              )}
            </Typography>
            <Divider sx={{ mb: 3, borderColor: '#e2e8f0' }} />

            <Grid container spacing={3}>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Organization Name"
                  name="name"
                  value={organizationData.name}
                  onChange={handleOrganizationChange}
                  disabled={!isEditingOrg}
                  required
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      backgroundColor: '#ffffff',
                      '& fieldset': {
                        borderColor: '#e2e8f0',
                      },
                      '&:hover fieldset': {
                        borderColor: '#cbd5e1',
                      },
                      '&.Mui-focused fieldset': {
                        borderColor: '#3b82f6',
                      },
                    },
                    '& .MuiInputLabel-root': {
                      color: '#64748b',
                    },
                    '& .MuiOutlinedInput-input': {
                      color: '#1e293b',
                    },
                  }}
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Description"
                  name="description"
                  value={organizationData.description}
                  onChange={handleOrganizationChange}
                  disabled={!isEditingOrg}
                  multiline
                  rows={3}
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      backgroundColor: '#ffffff',
                      '& fieldset': {
                        borderColor: '#e2e8f0',
                      },
                      '&:hover fieldset': {
                        borderColor: '#cbd5e1',
                      },
                      '&.Mui-focused fieldset': {
                        borderColor: '#3b82f6',
                      },
                    },
                    '& .MuiInputLabel-root': {
                      color: '#64748b',
                    },
                    '& .MuiOutlinedInput-input': {
                      color: '#1e293b',
                    },
                  }}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Website"
                  name="website"
                  value={organizationData.website}
                  onChange={handleOrganizationChange}
                  disabled={!isEditingOrg}
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      backgroundColor: '#ffffff',
                      '& fieldset': {
                        borderColor: '#e2e8f0',
                      },
                      '&:hover fieldset': {
                        borderColor: '#cbd5e1',
                      },
                      '&.Mui-focused fieldset': {
                        borderColor: '#3b82f6',
                      },
                    },
                    '& .MuiInputLabel-root': {
                      color: '#64748b',
                    },
                    '& .MuiOutlinedInput-input': {
                      color: '#1e293b',
                    },
                  }}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Email"
                  name="email"
                  value={organizationData.email}
                  onChange={handleOrganizationChange}
                  disabled={!isEditingOrg}
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      backgroundColor: '#ffffff',
                      '& fieldset': {
                        borderColor: '#e2e8f0',
                      },
                      '&:hover fieldset': {
                        borderColor: '#cbd5e1',
                      },
                      '&.Mui-focused fieldset': {
                        borderColor: '#3b82f6',
                      },
                    },
                    '& .MuiInputLabel-root': {
                      color: '#64748b',
                    },
                    '& .MuiOutlinedInput-input': {
                      color: '#1e293b',
                    },
                  }}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Phone"
                  name="phone"
                  value={organizationData.phone}
                  onChange={handleOrganizationChange}
                  disabled={!isEditingOrg}
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      backgroundColor: '#ffffff',
                      '& fieldset': {
                        borderColor: '#e2e8f0',
                      },
                      '&:hover fieldset': {
                        borderColor: '#cbd5e1',
                      },
                      '&.Mui-focused fieldset': {
                        borderColor: '#3b82f6',
                      },
                    },
                    '& .MuiInputLabel-root': {
                      color: '#64748b',
                    },
                    '& .MuiOutlinedInput-input': {
                      color: '#1e293b',
                    },
                  }}
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Address"
                  name="address"
                  value={organizationData.address}
                  onChange={handleOrganizationChange}
                  disabled={!isEditingOrg}
                  multiline
                  rows={2}
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      backgroundColor: '#ffffff',
                      '& fieldset': {
                        borderColor: '#e2e8f0',
                      },
                      '&:hover fieldset': {
                        borderColor: '#cbd5e1',
                      },
                      '&.Mui-focused fieldset': {
                        borderColor: '#3b82f6',
                      },
                    },
                    '& .MuiInputLabel-root': {
                      color: '#64748b',
                    },
                    '& .MuiOutlinedInput-input': {
                      color: '#1e293b',
                    },
                  }}
                />
              </Grid>
            </Grid>

            {isEditingOrg && (
              <Box sx={{ mt: 3, display: 'flex', justifyContent: 'flex-end' }}>
                <Button 
                  variant="outlined" 
                  sx={{ mr: 2 }}
                  onClick={() => {
                    setIsEditingOrg(false);
                    // Reset organization data
                    if (userOrganization) {
                      setOrganizationData({
                        name: userOrganization.name || '',
                        description: userOrganization.description || '',
                        website: userOrganization.website || '',
                        address: userOrganization.address || '',
                        phone: userOrganization.phone || '',
                        email: userOrganization.email || ''
                      });
                    }
                  }}
                >
                  Cancel
                </Button>
                <Button 
                  type="submit" 
                  variant="contained"
                  disabled={loading}
                >
                  {loading ? 'Saving...' : userOrganization ? 'Update Organization' : 'Create Organization'}
                </Button>
              </Box>
            )}
          </Box>
        )}

        {/* Branding Tab */}
        {tabValue === 2 && (
          <Box>
            <Typography variant="h6" gutterBottom sx={{ mt: 2, color: '#1e293b' }}>
              Brand Customization
              {!isEditingBranding && userOrganization && (
                <Button 
                  variant="outlined" 
                  size="small" 
                  sx={{ 
                    ml: 2,
                    color: '#3b82f6',
                    borderColor: '#3b82f6',
                    '&:hover': {
                      borderColor: '#2563eb',
                      backgroundColor: 'rgba(59, 130, 246, 0.1)',
                    },
                  }}
                  onClick={() => setIsEditingBranding(true)}
                >
                  Edit Branding
                </Button>
              )}
            </Typography>
            <Divider sx={{ mb: 3, borderColor: '#e2e8f0' }} />

            {!userOrganization ? (
              <Alert severity="info" sx={{ mb: 3 }}>
                Please create an organization first to customize branding.
              </Alert>
            ) : (

                <Box component="form" onSubmit={handleBrandingSubmit}>
                {/* Logo Management */}
                <Card sx={{ 
                  mb: 3,
                  backgroundColor: '#ffffff',
                  border: '1px solid #e2e8f0',
                  boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)',
                }}>
                  <CardContent>
                    <Typography variant="h6" gutterBottom sx={{ color: '#1e293b' }}>
                      Logo Management
                    </Typography>
                    <Grid container spacing={2}>
                      <Grid item xs={12} sm={4}>
                        <Box textAlign="center">
                          <Typography variant="subtitle2" gutterBottom sx={{ color: '#64748b' }}>
                            Main Logo
                          </Typography>
                          {brandingData.logo_url ? (
                            <Box>
                              <img 
                                src={brandingData.logo_url} 
                                alt="Logo" 
                                style={{ maxWidth: '100px', maxHeight: '60px', objectFit: 'contain' }}
                              />
                              <Box mt={1}>
                                <IconButton 
                                  size="small" 
                                  onClick={() => handleLogoDelete('logo')}
                                  disabled={!isEditingBranding}
                                >
                                  <DeleteIcon />
                                </IconButton>
                              </Box>
                            </Box>
                          ) : (
                            <Box 
                              sx={{ 
                                border: '2px dashed #ccc', 
                                p: 2, 
                                borderRadius: 1,
                                cursor: isEditingBranding ? 'pointer' : 'default'
                              }}
                              onClick={() => {
                                if (isEditingBranding) {
                                  setLogoType('logo');
                                  setLogoUploadDialog(true);
                                }
                              }}
                            >
                              <UploadIcon sx={{ fontSize: 40, color: '#ccc' }} />
                              <Typography variant="caption" display="block" sx={{ color: '#64748b' }}>
                                Upload Logo
                              </Typography>
                            </Box>
                          )}
                        </Box>
                      </Grid>
                      <Grid item xs={12} sm={4}>
                        <Box textAlign="center">
                          <Typography variant="subtitle2" gutterBottom sx={{ color: '#64748b' }}>
                            Dark Mode Logo
                          </Typography>
                          {brandingData.logo_dark_url ? (
                            <Box>
                              <img 
                                src={brandingData.logo_dark_url} 
                                alt="Dark Logo" 
                                style={{ maxWidth: '100px', maxHeight: '60px', objectFit: 'contain' }}
                              />
                              <Box mt={1}>
                                <IconButton 
                                  size="small" 
                                  onClick={() => handleLogoDelete('logo_dark')}
                                  disabled={!isEditingBranding}
                                >
                                  <DeleteIcon />
                                </IconButton>
                              </Box>
                            </Box>
                          ) : (
                            <Box 
                              sx={{ 
                                border: '2px dashed #ccc', 
                                p: 2, 
                                borderRadius: 1,
                                cursor: isEditingBranding ? 'pointer' : 'default'
                              }}
                              onClick={() => {
                                if (isEditingBranding) {
                                  setLogoType('logo_dark');
                                  setLogoUploadDialog(true);
                                }
                              }}
                            >
                              <UploadIcon sx={{ fontSize: 40, color: '#ccc' }} />
                              <Typography variant="caption" display="block">
                                Upload Dark Logo
                              </Typography>
                            </Box>
                          )}
                        </Box>
                      </Grid>
                      <Grid item xs={12} sm={4}>
                        <Box textAlign="center">
                          <Typography variant="subtitle2" gutterBottom>
                            Favicon
                          </Typography>
                          {brandingData.favicon_url ? (
                            <Box>
                              <img 
                                src={brandingData.favicon_url} 
                                alt="Favicon" 
                                style={{ maxWidth: '32px', maxHeight: '32px', objectFit: 'contain' }}
                              />
                              <Box mt={1}>
                                <IconButton 
                                  size="small" 
                                  onClick={() => handleLogoDelete('favicon')}
                                  disabled={!isEditingBranding}
                                >
                                  <DeleteIcon />
                                </IconButton>
                              </Box>
                            </Box>
                          ) : (
                            <Box 
                              sx={{ 
                                border: '2px dashed #ccc', 
                                p: 2, 
                                borderRadius: 1,
                                cursor: isEditingBranding ? 'pointer' : 'default'
                              }}
                              onClick={() => {
                                if (isEditingBranding) {
                                  setLogoType('favicon');
                                  setLogoUploadDialog(true);
                                }
                              }}
                            >
                              <UploadIcon sx={{ fontSize: 40, color: '#ccc' }} />
                              <Typography variant="caption" display="block">
                                Upload Favicon
                              </Typography>
                            </Box>
                          )}
                        </Box>
                      </Grid>
                    </Grid>
                  </CardContent>
                </Card>

                {/* Color Scheme */}
                <Card sx={{ mb: 3 }}>
                  <CardContent>
                    <Typography variant="h6" gutterBottom>
                      Color Scheme
                    </Typography>
                    <Grid container spacing={2}>
                      <Grid item xs={12} sm={6} md={4}>
                        <TextField
                          fullWidth
                          label="Primary Color"
                          name="primary_color"
                          type="color"
                          value={brandingData.primary_color}
                          onChange={handleBrandingChange}
                          disabled={!isEditingBranding}
                        />
                      </Grid>
                      <Grid item xs={12} sm={6} md={4}>
                        <TextField
                          fullWidth
                          label="Secondary Color"
                          name="secondary_color"
                          type="color"
                          value={brandingData.secondary_color}
                          onChange={handleBrandingChange}
                          disabled={!isEditingBranding}
                          sx={{
                            '& .MuiOutlinedInput-root': {
                              backgroundColor: '#ffffff',
                              '& fieldset': {
                                borderColor: '#e2e8f0',
                              },
                              '&:hover fieldset': {
                                borderColor: '#cbd5e1',
                              },
                              '&.Mui-focused fieldset': {
                                borderColor: '#3b82f6',
                              },
                            },
                            '& .MuiInputLabel-root': {
                              color: '#64748b',
                            },
                          }}
                        />
                      </Grid>
                      <Grid item xs={12} sm={6} md={4}>
                        <TextField
                          fullWidth
                          label="Accent Color"
                          name="accent_color"
                          type="color"
                          value={brandingData.accent_color}
                          onChange={handleBrandingChange}
                          disabled={!isEditingBranding}
                          sx={{
                            '& .MuiOutlinedInput-root': {
                              backgroundColor: '#ffffff',
                              '& fieldset': {
                                borderColor: '#e2e8f0',
                              },
                              '&:hover fieldset': {
                                borderColor: '#cbd5e1',
                              },
                              '&.Mui-focused fieldset': {
                                borderColor: '#3b82f6',
                              },
                            },
                            '& .MuiInputLabel-root': {
                              color: '#64748b',
                            },
                          }}
                        />
                      </Grid>
                      <Grid item xs={12} sm={6} md={4}>
                        <TextField
                          fullWidth
                          label="Background Color"
                          name="background_color"
                          type="color"
                          value={brandingData.background_color}
                          onChange={handleBrandingChange}
                          disabled={!isEditingBranding}
                          sx={{
                            '& .MuiOutlinedInput-root': {
                              backgroundColor: '#ffffff',
                              '& fieldset': {
                                borderColor: '#e2e8f0',
                              },
                              '&:hover fieldset': {
                                borderColor: '#cbd5e1',
                              },
                              '&.Mui-focused fieldset': {
                                borderColor: '#3b82f6',
                              },
                            },
                            '& .MuiInputLabel-root': {
                              color: '#64748b',
                            },
                          }}
                        />
                      </Grid>
                      <Grid item xs={12} sm={6} md={4}>
                        <TextField
                          fullWidth
                          label="Text Color"
                          name="text_color"
                          type="color"
                          value={brandingData.text_color}
                          onChange={handleBrandingChange}
                          disabled={!isEditingBranding}
                          sx={{
                            '& .MuiOutlinedInput-root': {
                              backgroundColor: '#ffffff',
                              '& fieldset': {
                                borderColor: '#e2e8f0',
                              },
                              '&:hover fieldset': {
                                borderColor: '#cbd5e1',
                              },
                              '&.Mui-focused fieldset': {
                                borderColor: '#3b82f6',
                              },
                            },
                            '& .MuiInputLabel-root': {
                              color: '#64748b',
                            },
                          }}
                        />
                      </Grid>
                    </Grid>
                  </CardContent>
                </Card>

                {isEditingBranding && (
                  <Box sx={{ mt: 3, display: 'flex', justifyContent: 'flex-end' }}>
                    <Button 
                      variant="outlined" 
                      sx={{ mr: 2 }}
                      onClick={() => {
                        setIsEditingBranding(false);
                        // Reset branding data
                        if (organizationBranding) {
                          setBrandingData({
                            primary_color: organizationBranding.primary_color || '#1976d2',
                            secondary_color: organizationBranding.secondary_color || '#dc004e',
                            accent_color: organizationBranding.accent_color || '#f57c00',
                            background_color: organizationBranding.background_color || '#ffffff',
                            text_color: organizationBranding.text_color || '#333333',
                            report_header_text: organizationBranding.report_header_text || '',
                            report_footer_text: organizationBranding.report_footer_text || '',
                            watermark_text: organizationBranding.watermark_text || '',
                            show_logo_in_reports: organizationBranding.show_logo_in_reports ?? true,
                            show_logo_in_header: organizationBranding.show_logo_in_header ?? true,
                            logo_url: organizationBranding.logo_url || '',
                            logo_dark_url: organizationBranding.logo_dark_url || '',
                            favicon_url: organizationBranding.favicon_url || ''
                          });
                        }
                      }}
                    >
                      Cancel
                    </Button>
                    <Button 
                      type="submit" 
                      variant="contained"
                      disabled={loading}
                    >
                      {loading ? 'Saving...' : 'Save Branding'}
                    </Button>
                  </Box>
                )}
                </Box>

            )}
          </Box>
        )}

        {/* Subscription tab removed */}

        {/* Logo Upload Dialog */}
        <Dialog open={logoUploadDialog} onClose={() => setLogoUploadDialog(false)}>
          <DialogTitle>
            Upload {logoType === 'logo' ? 'Logo' : logoType === 'logo_dark' ? 'Dark Logo' : 'Favicon'}
          </DialogTitle>
          <DialogContent>
            <input
              type="file"
              accept="image/*"
              onChange={(e) => {
                const file = e.target.files[0];
                if (file) {
                  handleLogoUpload(file);
                }
              }}
            />
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setLogoUploadDialog(false)}>Cancel</Button>
          </DialogActions>
        </Dialog>
      </Paper>
    </Container>
  </Box>
);
};

export default ProfilePage;