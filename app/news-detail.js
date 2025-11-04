// screens/news-detail.js
import { Heading, Image, Text, ScrollView, VStack } from "@gluestack-ui/themed";
import Header from "../components/header"; 
import { useLocalSearchParams } from "expo-router";

// 🔹 Fungsi format tanggal otomatis berdasarkan ID
const generateDateFromId = (id) => {
  const baseDate = new Date("2023-10-10");
  const newDate = new Date(baseDate);
  newDate.setDate(baseDate.getDate() - (id - 1));
  return newDate.toLocaleDateString("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
};

const NewsDetail = () => {
  const params = useLocalSearchParams();
  const item = params; // item = { id, title, image, content }

  // 🔹 Jika data tidak lengkap
  if (!item || !item.id) {
    return (
      <>
        <Header title="News" withBack={true} />
        <VStack flex={1} justifyContent="center" alignItems="center" px="$4">
          <Text color="$gray500" textAlign="center">
            Berita tidak ditemukan
          </Text>
        </VStack>
      </>
    );
  }

  // 🔹 Pisah isi konten jadi paragraf
  const paragraphs = (item.content || "")
    .split("\n\n")
    .map((p) => p.trim())
    .filter((p) => p !== "");

  return (
    <>
      {/* HEADER */}
      <Header title="News" withBack={true} />

      {/* ISI BERITA */}
      <ScrollView bg="$white" flex={1}>
        <VStack px="$5" py="$4">
          {/* TANGGAL */}
          <Text fontSize="$xs" color="$gray600" mb="$2" fontWeight="$medium">
            {generateDateFromId(item.id)}
          </Text>

          {/* JUDUL */}
          <Heading fontSize="$lg" fontWeight="$bold" mb="$4" lineHeight="$md">
            {item.title}
          </Heading>

          {/* GAMBAR (jika ada) */}
          {item.image ? (
            <Image
              source={{ uri: item.image }}
              alt={item.title}
              w="$full"
              h="$240"
              borderRadius="$xl"
              mb="$5"
              resizeMode="cover"
            />
          ) : null}

          {/* ISI PARAGRAF */}
          <VStack>
            {paragraphs.length > 0 ? (
              paragraphs.map((para, index) => (
                <Text
                  key={index}
                  fontSize="$md"
                  color="$gray800"
                  lineHeight="$lg"
                  textAlign="justify"
                  mb={index < paragraphs.length - 1 ? "$4" : 0}
                >
                  {para}
                </Text>
              ))
            ) : (
              <Text fontSize="$sm" color="$gray500">
                Tidak ada konten berita.
              </Text>
            )}
          </VStack>
        </VStack>
      </ScrollView>
    </>
  );
};

export default NewsDetail;
