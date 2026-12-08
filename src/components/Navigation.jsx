import {
  Box,
  Flex,
  Container,
  Spacer,
  HStack,
  Image,
  Link,
  Text
} from '@chakra-ui/react'
import { useState, useContext } from 'react'
import { EventContext } from '../context/EventContext'
import AddEventForm from './AddEventForm'
import { ColorModeToggle } from './ColorModeToggle'
export const Navigation = () => {
  const [modalOpen, setModalOpen] = useState(false)
  const { categories } = useContext(EventContext)
  return (
    <>
      <nav>
        <Box
          as='header'
          bg='black'
          color='#F8F6E8'
          position='sticky'
          top={0}
          zIndex='sticky'
          shadow='sm'
        >
          <Container>
            <Flex gap={2} h={16} align='center' marginX='auto'>
              <Image
                src='https://ihavetickets.nl/IHT_70_img/IHTlogo.webp'
                alt='I Have Tickets'
                w='50px'
                h='50px'
                display='none'
                css={{
                  '@media (width > 600px)': {
                    display: 'block'
                  }
                }}
              />

              <Spacer />
              <HStack spacing={8} align='center'>
                <Link
                  href='/'
                  color='white'
                  backgroundColor='#535448'
                  _hover={{ bg: '#dadad4', color: 'black' }}
                  px={3}
                  py={2}
                  borderRadius={4}
                >
                  Events
                </Link>
                <Link
                  onClick={() => setModalOpen(true)}
                  color='white'
                  backgroundColor='#535448'
                  _hover={{ bg: '#dadad4', color: 'black' }}
                  px={3}
                  py={2}
                  borderRadius={4}
                >
                  <Text
                    css={{ '@media (min-width: 600px)': { display: 'none' } }}
                  >
                    Add
                  </Text>

                  <Text
                    display='none'
                    css={{ '@media (min-width: 600px)': { display: 'inline' } }}
                  >
                    Add Event
                  </Text>
                </Link>
                <Link
                  href='/about'
                  color='white'
                  backgroundColor='#535448'
                  _hover={{ bg: '#dadad4', color: 'black' }}
                  px={3}
                  py={2}
                  borderRadius={4}
                >
                  About
                </Link>
                <ColorModeToggle />
              </HStack>
            </Flex>
          </Container>
        </Box>
      </nav>

      <AddEventForm
        modalOpen={modalOpen}
        cancel={() => setModalOpen(false)}
        finish={() => setModalOpen(false)}
        categories={categories}
      />
    </>
  )
}
