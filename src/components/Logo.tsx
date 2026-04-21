import { Image, Text, View } from 'react-native'

interface LogoProps {
  size?: 'sm' | 'md' | 'lg'
}

const sizes = {
  sm: { img: 32, text: 10 },
  md: { img: 46, text: 12 },
  lg: { img: 80, text: 21 },
}

export function Logo({ size = 'md' }: LogoProps) {
  const s = sizes[size]
  return (
    <View className="items-center" style={{ gap: size === 'lg' ? 4 : 1 }}>
      <Image
        source={require('../../assets/images/pawsync-dog.png')}
        style={{ width: s.img, height: s.img }}
        resizeMode="contain"
      />
      <Text
        style={{ fontSize: s.text, color: '#3d2314', letterSpacing: 3 }}
        className="font-sans-extrabold"
      >
        PAWSYNC
      </Text>
    </View>
  )
}
