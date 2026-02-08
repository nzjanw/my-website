import PhotoGrid from "../components/PhotoGrid";

export default function Photos() {
  const photos = [
  {
    src: "/photos/photo1.jpg",
    caption: "Bus stop in the winter. It was snowing a lot this month.",
  },
  {
    src: "/photos/photo2.jpg",
    caption: "When we went to listen to a concert in the Beijing Opera House. This guy is just tuning the harsichord.",
  },
  {
    src: "/photos/photo3.jpg",
    caption: "Lunch in Asakusa. It was SO hot!!!",
  },
  {
    src: "/photos/photo4.jpg",
    caption: "The shrine at the top of a mountain on Enoshima Island.",
  },
  {
    src: "/photos/photo5.jpg",
    caption: "Cherry blossoms? I think...",
  },
  {
    src: "/photos/photo6.jpg",
    caption: "A monkey in a shop in Kyoto when we were eating mochi.",
  },
  {
    src: "/photos/photo7.jpg",
    caption: "A market in Kyoto.",
  },
  {
    src: "/photos/photo8.jpg",
    caption: "A pond filled with lotus leaves in Arashiyama.",
  },
  {
    src: "/photos/photo9.jpg",
    caption: "We took a train and ended up here, a bunch of rice(?) fields.",
  },
  {
    src: "/photos/photo10.jpg",
    caption: "Residential street on a very sunny day in Kyoto.",
  },
  {
    src: "/photos/photo11.jpg",
    caption: "We made it to the top!!!!",
  },
  {
    src: "/photos/photo12.jpg",
    caption: "Nara park... So many deer!",
  },
  {
    src: "/photos/photo13.jpg",
    caption: "On the train from Narita Airport to Tokyo... then to Kyoto...",
  },
  {
    src: "/photos/photo14.jpg",
    caption: "Smushed cat in cafe. :)",
  },
  {
    src: "/photos/photo15.jpg",
    caption: "A lantern event we happened to pass by. Super crowded.",
  },
  {
    src: "/photos/photo16.jpg",
    caption: "Buddha in Kamakura.",
  },{
    src: "/photos/photo17.jpg",
    caption: "A bridge in Enoshima.",
  },{
    src: "/photos/photo18.jpg",
    caption: "We waited horus for these cream puffs!!!",
  },
];


  return (
    <main className="p-8 max-w-5xl mx-auto">
      <h1 className="text-3xl font-bold mb-8 text-center">Photos</h1>
      <h3 className="text-md mb-8 text-center">Here are a collection of photos I have taken in no particular order...</h3>
      <PhotoGrid photos={photos}/>

    </main>
  );
}
