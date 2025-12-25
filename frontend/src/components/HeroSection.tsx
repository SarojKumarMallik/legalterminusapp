import React, { FC, useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
  Image,
  FlatList,
  NativeScrollEvent,
  NativeSyntheticEvent,
} from 'react-native';

const { width } = Dimensions.get('window');

/* ---------- TYPES ---------- */
interface SlideItem {
  id: string;
  title: string;
  subtitle: string;
  image: any;
}

/* ---------- SLIDER DATA ---------- */
const SLIDES: SlideItem[] = [
  {
    id: '1',
    title: 'Welcome to SchoolVoice',
    subtitle: 'Smart solutions for schools',
    image: require('../assets/slider/slide2.jpg'),
  },
  {
    id: '2',
    title: 'Manage Services Easily',
    subtitle: 'All services in one place',
    image: require('../assets/slider/slide2.jpg'),
  },
  {
    id: '3',
    title: 'Stay Connected',
    subtitle: 'Instant updates & alerts',
    image: require('../assets/slider/slide2.jpg'),
  },
];

const HeroSection: FC = () => {
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const flatListRef = useRef<FlatList<SlideItem>>(null);
  const currentIndexRef = useRef<number>(0);

  /* ---------- AUTO SLIDE (SAFE) ---------- */
  useEffect(() => {
    const interval = setInterval(() => {
      const nextIndex =
        currentIndexRef.current === SLIDES.length - 1
          ? 0
          : currentIndexRef.current + 1;

      currentIndexRef.current = nextIndex;

      flatListRef.current?.scrollToIndex({
        index: nextIndex,
        animated: true,
      });

      setActiveIndex(nextIndex);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  /* ---------- SCROLL HANDLER ---------- */
  const onScroll = (
    event: NativeSyntheticEvent<NativeScrollEvent>
  ): void => {
    const index = Math.round(
      event.nativeEvent.contentOffset.x / width
    );

    currentIndexRef.current = index;
    setActiveIndex(index);
  };

  /* ---------- RENDER ITEM ---------- */
  const renderItem = ({ item }: { item: SlideItem }) => (
    <View style={styles.slide}>
      <Image source={item.image} style={styles.image} />
      <View style={styles.overlay}>
        <Text style={styles.title}>{item.title}</Text>
        <Text style={styles.subtitle}>{item.subtitle}</Text>
      </View>
    </View>
  );

  return (
    <View>
      <FlatList
        ref={flatListRef}
        data={SLIDES}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onScroll={onScroll}
        scrollEventThrottle={16}
      />

      <View style={styles.dotsContainer}>
        {SLIDES.map((_, index) => (
          <View
            key={index}
            style={[
              styles.dot,
              activeIndex === index && styles.activeDot,
            ]}
          />
        ))}
      </View>
    </View>
  );
};

export default HeroSection;

/* ---------- STYLES ---------- */
const styles = StyleSheet.create({
  slide: {
    width,
    height: 220,
  },

  image: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },

  overlay: {
    position: 'absolute',
    bottom: 20,
    left: 16,
    right: 16,
  },

  title: {
    color: '#fff',
    fontSize: 22,
    fontWeight: 'bold',
  },

  subtitle: {
    color: '#fff',
    fontSize: 14,
    marginTop: 4,
  },

  dotsContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginVertical: 10,
  },

  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#ccc',
    marginHorizontal: 4,
  },

  activeDot: {
    backgroundColor: '#2FA84F',
    width: 16,
  },
});
