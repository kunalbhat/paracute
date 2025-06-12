import Image from "next/image";

export default function Home() {
  return (
    <div className="mx-auto w-full flex flex-col items-center justify-center h-screen">
      <Image
        src="/paracute.png"
        alt="Parakeet"
        width={320}
        height={320}
        className="image-container"
      />
    </div>
  );
}
