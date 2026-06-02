import { View, ActivityIndicator, StyleSheet, Text } from 'react-native';
import { COLORS, SPACING, FONT_SIZE } from '../../constants/theme.js';

export const LoadingSpinner = () => {
    <View style={styles.loadingContainer}>
        <ActivityIndicator size="Large" color={COLORS.primary} />
    </View>
};

export const EmptyState = ({ message = "No hay datos disponibles"}) => {
    <View style={styles.center}>
        <Text style={styles.emptyText}>{message}</Text>
    </View>
};

export const Card = ({ children, style }) => {
    <View style={[styles.card, style]}>
        {children}
    </View>
};