import { Image } from 'expo-image';
import { StyleSheet, useWindowDimensions, View } from 'react-native';

const cream = '#FEF7ED';
const logoRatio = 1774 / 887;

export default function HomeScreen() {
  const { width, height } = useWindowDimensions();
  const logoWidth = Math.min(width - 48, 520, (height - 150) * logoRatio);

  return (
    <View style={styles.screen}>
      <Image
        source={require('@/assets/images/apnasaath-navy-gold.png')}
        style={{ width: logoWidth, height: logoWidth / logoRatio }}
        contentFit="contain"
        accessibilityLabel="ApnaSaath. A little closer, every day."
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: cream,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
    paddingTop: 84,
    paddingBottom: 28,
  },
});
