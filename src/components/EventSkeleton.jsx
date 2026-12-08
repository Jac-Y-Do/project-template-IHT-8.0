import { Card, Skeleton, SkeletonText, Stack } from '@chakra-ui/react'
import { useTheme } from 'next-themes'
export default function EventSkeleton () {
  const { resolvedTheme } = useTheme()
  return (
    <Card.Root
      borderRadius='xl'
      h='auto'
      w={{ base: '100%', sm: '280px', md: '300px' }}
      flexShrink={0}
      shadow='md'
      backgroundColor={resolvedTheme === 'light' ? 'white' : 'black'}
      color={resolvedTheme === 'light' ? 'black' : 'white'}
    >
      <Card.Body display='flex' flexDirection='column'>
        <Skeleton
          aspectRatio={{ base: 16 / 9, md: 4 / 3 }}
          borderRadius='lg'
          overflow='hidden'
        />

        <Stack mt={{ base: 4, md: 6 }} gap={{ base: 2, md: 3 }}>
          <SkeletonText noOfLines={6} skeletonHeight='16px' gap='6' />
        </Stack>
      </Card.Body>
    </Card.Root>
  )
}
