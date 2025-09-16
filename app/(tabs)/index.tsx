import { ScrollView, View, Text, TouchableOpacity, Dimensions, Animated, Modal, FlatList } from "react-native";
import { useRouter } from "expo-router";
import { useState } from "react";
import { Activity, BookOpen, CalendarCheck, Wallet, BarChart2, Code, ChevronLeft, ChevronRight, X } from "lucide-react-native";
import { toEthiopian, toGregorian } from 'ethiopian-calendar-new';  // library

const { width } = Dimensions.get("window");

export default function Home() {
  const router = useRouter();
  const scrollX = new Animated.Value(0);

  const sliderCards = [
    { title: "Daily Habits", subtitle: "Track routines", icon: CalendarCheck, color: "#6366F1", route: "/habits" },
    { title: "Finance", subtitle: "Check income & expenses", icon: Wallet, color: "#22C55E", route: "/finance" },
    { title: "Journal", subtitle: "Write thoughts", icon: BookOpen, color: "#3B82F6", route: "/journal" },
    { title: "Statistics", subtitle: "Review progress", icon: BarChart2, color: "#F59E0B", route: "/statistics" },
  ];

  const dailyTasks = [
    { title: "Code", icon: Code, key: "code", route: "/habits/code" },
    { title: "Workout", icon: Activity, key: "workout", route: "/habits/workout" },
    { title: "Feed Chickens", icon: null, emoji: "🐔", key: "chicken", route: "/habits/chicken" },
    { title: "Read", icon: BookOpen, key: "read", route: "/habits/read" },
    { title: "Pray", icon: BookOpen, key: "pray", route: "/habits/pray" },
    { title: "Football", icon: null, emoji: "⚽", key: "football", route: "/habits/football" },
  ];

  const weekDays = [
    { en: "Sun", am: "እሁድ" }, { en: "Mon", am: "ሰኞ" }, { en: "Tue", am: "ማክሰኞ" },
    { en: "Wed", am: "ረቡዕ" }, { en: "Thu", am: "ሐሙስ" }, { en: "Fri", am: "አርብ" },
    { en: "Sat", am: "ቅዳሜ" },
  ];

  const todayGC = new Date();
  const todayEC = toEthiopian(todayGC.getFullYear(), todayGC.getMonth() + 1, todayGC.getDate()); 
  const todayIndex = todayGC.getDay(); // 0 = Sunday

  const finance = { gain: 1250, spend: 430 };

  const GC_MONTHS = [
    "January","February","March","April","May","June","July","August","September","October","November","December"
  ];

  const EC_MONTHS = [
    "መስከረም","ጥቅምት","ኅዳር","ታኅሣሥ","ጥር","የካቲት","መጋቢት","ሚያዝያ","ግንቦት","ሰኔ","ሐምሌ","ነሐሴ","ጳጉሜን"
  ];

  const [selectedGMonth, setSelectedGMonth] = useState(todayGC.getMonth());         
  const [selectedEMonth, setSelectedEMonth] = useState(todayEC.month - 1);        
  const [selectedGYear, setSelectedGYear] = useState(todayGC.getFullYear());
  const [selectedEYear, setSelectedEYear] = useState(todayEC.year);
  const [monthModal, setMonthModal] = useState(false);
  const [calendarType, setCalendarType] = useState<"GC" | "EC">("GC");

  const daysInEthiopianMonth = (month: number, year: number) => {
    if (month < 13) return 30;
    return (year % 4 === 3) ? 6 : 5;
  };

  const renderCalendar = (type: "GC" | "EC") => {
    let year, monthIndex, totalDays, firstDayOfMonth;

    if (type === "GC") {
      year = selectedGYear;
      monthIndex = selectedGMonth;
      totalDays = new Date(year, monthIndex + 1, 0).getDate();
      firstDayOfMonth = new Date(year, monthIndex, 1).getDay();
    } else {
      year = selectedEYear;
      monthIndex = selectedEMonth;
      totalDays = daysInEthiopianMonth(monthIndex + 1, year);
      const gc = toGregorian(year, monthIndex + 1, 1);
      firstDayOfMonth = new Date(gc.year, gc.month - 1, gc.day).getDay();
    }

    const calendarDays: (number | null)[] = [];
    for (let i = 0; i < firstDayOfMonth; i++) calendarDays.push(null);
    for (let d = 1; d <= totalDays; d++) calendarDays.push(d);

    return (
      <View className="mt-3">
        <View className="flex-row">
          {weekDays.map((day, idx) => (
            <View key={idx} className="flex-1 items-center p-1">
              <Text className="text-textSecondary text-xs font-bold">{day.en}</Text>
            </View>
          ))}
        </View>
        <View className="flex-row flex-wrap mt-2">
          {calendarDays.map((day, idx) => (
            <View key={idx} style={{ width: `${100/7}%` }} className="p-1 items-center">
              {day ? (
                <View className={`w-8 h-8 items-center justify-center rounded-full
                  ${ (type === "GC" && day === todayGC.getDate() && selectedGMonth === todayGC.getMonth() && selectedGYear === todayGC.getFullYear())
                    || (type === "EC" && day === todayEC.day && selectedEMonth === todayEC.month - 1 && selectedEYear === todayEC.year)
                      ? "bg-primary" : "bg-darkCard"}`}>
                  <Text className="text-textPrimary">{day}</Text>
                </View>
              ) : <View className="w-8 h-8"/>}
            </View>
          ))}
        </View>
      </View>
    );
  };

  return (
    <ScrollView className="flex-1 bg-darkBg p-5">
      {/* Current date */}
      <Text className="text-textPrimary text-lg mb-2">
        {GC_MONTHS[todayGC.getMonth()]} {todayGC.getDate()}, {todayGC.getFullYear()}
      </Text>
      <Text className="text-textSecondary text-md mb-6">
        {EC_MONTHS[todayEC.month - 1]} {todayEC.day}, {todayEC.year}
      </Text>

      {/* Slider */}
      <Animated.ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        snapToInterval={width * 0.7 + 20}
        decelerationRate="fast"
        onScroll={Animated.event([{ nativeEvent: { contentOffset: { x: scrollX } } }], { useNativeDriver: false })}
        scrollEventThrottle={16}
        contentContainerStyle={{ paddingRight: 20 }}
        className="mb-6"
      >
        {sliderCards.map((card, idx) => {
          const scale = scrollX.interpolate({
            inputRange: [
              (width * 0.7 + 20) * (idx - 1),
              (width * 0.7 + 20) * idx,
              (width * 0.7 + 20) * (idx + 1),
            ],
            outputRange: [0.9, 1, 0.9],
            extrapolate: "clamp",
          });
          return (
            <Animated.View key={idx} style={{ transform: [{ scale }], width: width * 0.7, marginRight: 20 }}>
              <TouchableOpacity
                className="bg-darkCard rounded-3xl p-5 shadow-md"
                activeOpacity={0.8}
                onPress={() => router.push(card.route)}
              >
                <View className="flex-row items-center mb-3">
                  <card.icon size={28} color={card.color} />
                  <Text className="text-textPrimary text-lg font-bold ml-3">{card.title}</Text>
                </View>
                <Text className="text-textSecondary text-sm">{card.subtitle}</Text>
                <View className="mt-4 h-1 rounded-full" style={{ backgroundColor: card.color }} />
              </TouchableOpacity>
            </Animated.View>
          );
        })}
      </Animated.ScrollView>

      {/* Week Overview */}
      <Text className="text-textPrimary font-bold text-xl mb-3">Week Overview</Text>
      <View className="flex-row justify-between mb-6">
        {weekDays.map((day, idx) => (
          <View
            key={idx}
            className={`rounded-xl px-3 py-2 ${todayIndex === idx ? "bg-primary" : "bg-darkCard"}`}
          >
            <Text className="text-textPrimary text-sm text-center">{day.am}</Text>
            <Text className="text-textSecondary text-xs text-center">{day.en}</Text>
          </View>
        ))}
      </View>

      {/* Daily Tasks */}
      <Text className="text-textPrimary font-bold text-xl mb-3">Today's Tasks</Text>
      <View className="flex-row flex-wrap justify-between mb-6">
        {dailyTasks.map((task, idx) => (
          <TouchableOpacity
            key={idx}
            className="rounded-2xl p-4 mb-4 flex-row items-center justify-between"
            style={{
              backgroundColor: "#2A2A34",
              width: width * 0.44,
              shadowColor: "#000",
              shadowOffset: { width: 0, height: 5 },
              shadowOpacity: 0.1,
              shadowRadius: 8,
              elevation: 5,
            }}
            activeOpacity={0.8}
            onPress={() => router.push(task.route)}
          >
            <View className="flex-row items-center">
              {task.icon ? <task.icon size={24} color="#dc00f0ff" /> : <Text style={{ fontSize: 24 }}>{task.emoji}</Text>}
              <Text className="text-textPrimary font-semibold ml-2">{task.title}</Text>
            </View>
          </TouchableOpacity>
        ))}
      </View>

      {/* Finance */}
      <Text className="text-textPrimary font-bold text-xl mb-3">Finance</Text>
      <View className="bg-darkCard rounded-2xl p-5 flex-row justify-between shadow-md mb-6">
        <View className="flex-1 mr-2">
          <Text className="text-textSecondary">Income</Text>
          <Text className="text-textPrimary font-bold text-2xl" style={{ color: "#22C55E" }}>
            {finance.gain} ETB
          </Text>
        </View>
        <View className="flex-1 ml-2">
          <Text className="text-textSecondary">Expenses</Text>
          <Text className="text-textPrimary font-bold text-2xl" style={{ color: "#EF4444" }}>
            {finance.spend} ETB
          </Text>
        </View>
      </View>

      {/* Month Selector */}
      <Text className="text-textPrimary font-bold text-xl mb-3">Month</Text>
      <View className="flex-row justify-between mb-6">
        <TouchableOpacity 
          className="bg-darkCard rounded-xl p-3 flex-1 mr-2" 
          onPress={() => { setCalendarType("GC"); setMonthModal(true); }}
        >
          <Text className="text-textSecondary text-sm">Gregorian</Text>
          <Text className="text-textPrimary font-bold text-lg">{GC_MONTHS[selectedGMonth]} {selectedGYear}</Text>
        </TouchableOpacity>
        <TouchableOpacity 
          className="bg-darkCard rounded-xl p-3 flex-1 ml-2" 
          onPress={() => { setCalendarType("EC"); setMonthModal(true); }}
        >
          <Text className="text-textSecondary text-sm">Ethiopian</Text>
          <Text className="text-textPrimary font-bold text-lg">{EC_MONTHS[selectedEMonth]} {selectedEYear}</Text>
        </TouchableOpacity>
      </View>

      {/* Month Modal */}
      <Modal visible={monthModal} animationType="fade" transparent>
        <View className="flex-1 justify-center items-center bg-black/50">
          <View className="bg-darkCard p-5 rounded-2xl w-11/12 max-h-4/5">
            <View className="flex-row justify-between items-center mb-4">
              <Text className="text-textPrimary font-bold text-xl">
                {calendarType === "GC" ? "Select Month" : "ወር ምረጥ"}
              </Text>
              <TouchableOpacity onPress={() => setMonthModal(false)}>
                <X size={22} color="#aaa" />
              </TouchableOpacity>
            </View>

            {/* Year navigation */}
            <View className="flex-row justify-between items-center mb-3">
              <TouchableOpacity 
                onPress={() => {
                  if (calendarType === "GC") setSelectedGYear(y => y - 1);
                  else setSelectedEYear(y => y - 1);
                }}
                className="p-2 bg-darkBg rounded-lg"
              >
                <ChevronLeft size={20} color="#fff" />
              </TouchableOpacity>
              <Text className="text-textPrimary text-lg font-bold">
                {calendarType === "GC" ? selectedGYear : selectedEYear}
              </Text>
              <TouchableOpacity 
                onPress={() => {
                  if (calendarType === "GC") setSelectedGYear(y => y + 1);
                  else setSelectedEYear(y => y + 1);
                }}
                className="p-2 bg-darkBg rounded-lg"
              >
                <ChevronRight size={20} color="#fff" />
              </TouchableOpacity>
            </View>

            {/* Month Grid */}
            <FlatList
              data={calendarType === "GC" ? GC_MONTHS : EC_MONTHS}
              numColumns={3}
              keyExtractor={(_, index) => index.toString()}
              renderItem={({ item, index }) => (
                <TouchableOpacity
                  className="m-2 bg-darkBg rounded-xl p-3 flex-1 items-center justify-center"
                  onPress={() => {
                    if (calendarType === "GC") {
                      setSelectedGMonth(index);
                    } else {
                      setSelectedEMonth(index);
                    }
                  }}
                >
                  <Text className="text-textPrimary">{item}</Text>
                </TouchableOpacity>
              )}
            />

            {/* Calendar Preview */}
            <Text className="text-textSecondary text-sm mt-3">Calendar Preview</Text>
            {renderCalendar(calendarType)}

            {/* Done button */}
            <TouchableOpacity 
              className="bg-primary rounded-xl py-3 mt-4"
              onPress={() => setMonthModal(false)}
            >
              <Text className="text-center text-white font-bold">Done</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </ScrollView>
  );
}
