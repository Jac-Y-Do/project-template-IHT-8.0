import {
  Stack,
  Box,
  SimpleGrid,
  HStack,
  Skeleton,
  SkeletonText
} from '@chakra-ui/react'
import { useTheme } from 'next-themes'

export default function EventPageSkeleton () {
  const { resolvedTheme } = useTheme()
  return (
    <>
      <Box
        position='relative'
        width='100%'
        margin='auto'
        overflow='hidden'
        backgroundColor='#dadad4'
      >
        <Skeleton
          w='100%'
          objectFit='cover'
          aspectRatio={{ base: 16 / 9 }}
          maxH={{ base: 300, sm: 300, lg: 400, xl: 500 }}
        />
      </Box>

      <SimpleGrid
        columns={{ base: 1, sm: 1, md: 2, lg: 2 }}
        gap={{ base: 4, md: 6 }}
        paddingTop='16px'
        paddingBottom={16}
        maxW='1440px'
        marginX='auto'
        backgroundColor={resolvedTheme === 'light' ? 'white' : 'black'}
      >
        <Box margin={10}>
          <Stack flex='1' gap={{ base: 2 }}>
            {/* title */}
            <SkeletonText
              noOfLines={1}
              height='30px'
              marginBottom={2}
            ></SkeletonText>

            <SkeletonText
              noOfLines={1}
              height='20px'
              marginBottom={2}
            ></SkeletonText>

            <SkeletonText noOfLines={1} marginBottom={2}></SkeletonText>

            <SkeletonText
              noOfLines={1}
              height='20px'
              marginBottom={2}
            ></SkeletonText>

            <SkeletonText noOfLines={1} marginBottom={2}></SkeletonText>

            <SkeletonText
              noOfLines={1}
              height='20px'
              marginBottom={2}
            ></SkeletonText>

            <SkeletonText noOfLines={1} marginBottom={2}></SkeletonText>
            <SkeletonText noOfLines={1} marginBottom={2}></SkeletonText>

            {/* dit worden de buttons */}
            <HStack gap={{ base: 2 }} h='50px'>
              <SkeletonText noOfLines={1} skeletonHeight='15' h='30px' />
              <SkeletonText noOfLines={1} skeletonHeight='15' h='30px' />
              <SkeletonText noOfLines={1} skeletonHeight='15' h='30px' />
            </HStack>
          </Stack>
        </Box>

        <Box margin={10}>
          <Skeleton
            w='100%'
            h={{ base: 300, sm: 300, lg: 400, xl: 500 }}
            objectFit='cover'
            border='1px solid #535448'
            borderRadius='xl'
          />
        </Box>
      </SimpleGrid>
    </>
  )
}
