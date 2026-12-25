import { StyleSheet, Text, View, type StyleProp, type ViewStyle } from 'react-native';

import { colors, radius } from '@/theme';

export function ProductArt({
  emoji,
  style,
  emojiSize = 44,
}: {
  emoji: string;
  style?: StyleProp<ViewStyle>;
  emojiSize?: number;
}) {
  return (
    <View style={[styles.art, style]}>
      <View style={styles.circle} />
      <Text
        accessible={false}
        style={{ fontSize: emojiSize, lineHeight: emojiSize * 1.18 }}>
        {emoji}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  art: {
    backgroundColor: colors.soft,
    borderRadius: radius.lg,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  circle: {
    position: 'absolute',
    width: 78,
    height: 78,
    borderRadius: 39,
    backgroundColor: '#EAE4D6',
    opacity: 0.75,
  },
});