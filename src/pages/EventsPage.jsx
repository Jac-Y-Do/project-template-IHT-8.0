import { EventContext } from '../context/EventContext'
import {
  Box,
  Text,
  Flex,
  InputGroup,
  Input,
  Container,
  Checkbox,
  HStack
} from '@chakra-ui/react'
import { useNavigate } from 'react-router-dom'
import { useContext, useEffect, useState } from 'react'
import { EventCard } from '../components/EventCard'
import { MdSearch } from 'react-icons/md'
import ImageCarousel from '../components/ImageCarousel'
import '../components/ImageCarousel.css'
import EventSkeleton from '../components/EventSkeleton'

export const EventsPage = () => {
  const { events, categories, loading, error } = useContext(EventContext)
  const navigate = useNavigate()
  const [eventList, setEventList] = useState([])
  const [searchItem, setSearchItem] = useState('')
  const [selectedCategoryIds, setSelectedCategoryIds] = useState([])
  useEffect(() => {
    filterEvents(selectedCategoryIds, searchItem)
  }, [events, categories, selectedCategoryIds, searchItem])
  /*
  useEffect(() => {
    setEventList(events)
  }, [events])
*/

  const filterEvents = (categoryIds, searchTerm) => {
    const filteredItems = events.filter(event => {
      const matchesCategory =
        categoryIds.length === 0 ||
        event.categoryIds.some(id => categoryIds.includes(id))

      const matchesSearchTerm =
        event.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        event.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        event.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
        event.startTime.toLowerCase().includes(searchTerm.toLowerCase()) ||
        event.endTime.toLowerCase().includes(searchTerm.toLowerCase()) ||
        event.categoryIds.some(categoryId => {
          const category = categories.find(
            category => category.id === categoryId
          )
          return category?.name.toLowerCase().includes(searchTerm.toLowerCase())
        })

      return matchesCategory && matchesSearchTerm
    })
    setEventList(filteredItems)
  }

  // nieuwe handleInputChange
  const handleInputChange = e => {
    // get the value of the search
    const searchTerm = e.target.value
    // set the searchItem state
    setSearchItem(searchTerm)
  }

  const handleCategoryChange = (categoryId, checked) => {
    setSelectedCategoryIds(currentIds => {
      const newIds = checked
        ? [...currentIds, categoryId]
        : currentIds.filter(id => id !== categoryId)

      handleCategoryFilter(newIds)
      return newIds
    })
  }

  const handleCategoryFilter = categoryIds => {
    const filteredItems = events.filter(event => {
      return (
        categoryIds.length === 0 ||
        event.categoryIds.some(id => categoryIds.includes(id))
      )
    })
    setEventList(filteredItems)
  }

  useEffect(() => {
    // 👇️ Scroll to top on page load
    window.scrollTo({ top: 0, left: 0, behavior: 'smooth' })
  }, [])

  return (
    <>
      <Box
        position='relative'
        width='100%'
        margin='auto'
        overflow='hidden'
        backgroundColor='#dadad4'
      >
        <ImageCarousel />

        <Text
          position='absolute'
          top={{ base: 100, sm: 100, lg: 150, xl: 200 }}
          left='50%'
          transform='translate(-50%, -50%)'
          textShadow='2px 2px 2px rgba(255, 255, 255, 0.7)'
          color='black'
          style={{ fontSize: 'clamp(0.4rem, 4vw, 2rem)' }}
          size={{ base: 'lg', lg: '2xl' }}
        >
          Search your event here...
        </Text>

        <InputGroup
          position='absolute'
          top={{ base: 150, sm: 150, lg: 200, xl: 250 }}
          left='50%'
          width={{ base: '70%', md: '50%', lg: '40%' }}
          transform='translate(-50%, -50%)'
          flex='1'
          css={{ color: 'white' }}
          startElement={<MdSearch />}
        >
          <Input
            placeholder='search...'
            _placeholder={{ color: 'white' }}
            backgroundColor='white'
            color='black'
            onChange={handleInputChange}
            name='myInput'
            value={searchItem}
            borderColor={'#535448'}
            borderRadius='lg'
            h={11}
          />
        </InputGroup>
      </Box>

      <Box maxW='1440px' marginX='auto' p={6}>
        <HStack m={4}>
          <Text>Select a category:</Text>
          {categories.map(category => (
            <Checkbox.Root
              key={category.id}
              checked={selectedCategoryIds.includes(category.id)}
              onCheckedChange={details =>
                handleCategoryChange(category.id, details.checked)
              }
            >
              <Checkbox.HiddenInput />
              <Checkbox.Control />
              <Checkbox.Label>{category.name}</Checkbox.Label>
            </Checkbox.Root>
          ))}
        </HStack>
      </Box>
      <Box maxW='1800px' marginX='auto' p={6}>
        <Flex wrap='wrap' justifyContent='center' gap={4} p={6}>
          {loading
            ? Array.from({ length: events.length || 9 }).map((_, i) => (
                <EventSkeleton key={i} />
              ))
            : eventList.map(e => (
                <EventCard
                  key={e.id}
                  event={e}
                  categories={categories}
                  navigate={navigate}
                />
              ))}
        </Flex>

        {error && <Text color='red.500'>{error}</Text>}
        {!loading && !error && eventList.length === 0 && (
          <Container centerContent fontSize={{ base: '3xl' }}>
            No events found...
          </Container>
        )}
      </Box>
    </>
  )
}
