import { View } from 'react-native';
import { Link, router } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Button } from '@/components/Button';

import { ScreenContent } from '@/components/ScreenContent';

export default function Home() {
  const insets = useSafeAreaInsets();

  return (
    <View className="flex-1 bg-white px-4">
      <ScreenContent path="app/index.tsx" title="Home" />

      <View className={styles.buttonWrapper} style={{ paddingBottom: insets.bottom }}>
        <Button
          title="Show Details"
          className='bg-red-500'
          onPress={() => router.push({ pathname: '/details', params: { name: 'Dan' } })}
        />
        <Link href={
          {
            pathname: '/details',
            params: { name: 'Dan' }
          }
        } asChild>
          <Button
            title="Show Details"
            className='bg-red-500'
          />
        </Link>
         <Link href={
          {
            pathname: '/details',
            params: { name: 'Dan' }
          }
        } asChild>
          <Button
            title="Show Details"
            style={{ paddingVertical: 10, backgroundColor:"red" }}
          />
          
        </Link>
      </View>
    </View>
  );
}

const styles = {
  buttonWrapper: 'w-full',
  container: 'flex flex-1 bg-white px-4',
};
