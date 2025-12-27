import { MD3LightTheme as DefaultTheme } from 'react-native-paper';

export const AppColors = {
  primary: '#FF6B2C', // Vibrant Orange
  primaryDark: '#E85D1F', // Deep Orange for pressed states
  primaryLight: '#FF8C52', // Light Orange for accents
  onPrimary: '#FFFFFF',
  secondary: '#2C3E50', // Deep Slate
  onSecondary: '#FFFFFF',
  background: '#FFFFFF', // Crisp White
  surface: '#FFF3ED', // Soft orange-tinted surface
  surfaceLight: '#FFF8F3', // Very light orange for cards
  error: '#EF4444',
  success: '#10B981',
  warning: '#F59E0B',
  info: '#3B82F6',
  text: '#1E293B',
  textSecondary: '#64748B',
  border: '#FFE5D9',
  borderLight: '#FFF0E8',
  // Gradient colors
  gradientStart: '#FF6B2C',
  gradientEnd: '#FF8C52',
  // Status colors with orange theme
  statusActive: '#FF6B2C',
  statusActiveLight: '#FFF3ED',
  statusExpected: '#3B82F6',
  statusExpectedLight: '#EFF6FF',
};

export const AppTheme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    primary: AppColors.primary,
    onPrimary: AppColors.onPrimary,
    background: AppColors.background,
    surface: AppColors.surface,
    error: AppColors.error,
    onSurface: AppColors.text,
    secondary: AppColors.secondary,
    secondaryContainer: '#FFE5D9',
    onSecondaryContainer: '#7C2D12',
    outline: '#FFD4BF',
    surfaceVariant: AppColors.surfaceLight,
  },
  roundness: 16, // More rounded corners for modern look
};
