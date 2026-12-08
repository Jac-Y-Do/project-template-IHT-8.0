import { Outlet } from 'react-router-dom'
import { Navigation } from './Navigation'
import { Box, Flex } from '@chakra-ui/react'
import { Footer } from './Footer'
import { Toaster } from './ui/toaster'
import { useNavigation } from 'react-router-dom'
import EventPageSkeleton from './EventPageSkeleton'

export const Root = () => {
  const navigation = useNavigation()

  const isEventLoading =
    navigation.state === 'loading' &&
    navigation.location?.pathname.startsWith('/event/')

  return (
    <Flex direction='column' minHeight='100vh'>
      <Navigation />
      <Box flex='1'>{isEventLoading ? <EventPageSkeleton /> : <Outlet />}</Box>

      <Footer />
      <Toaster />
    </Flex>
  )
}
