import Image from 'next/image';

export function Logo() {
  return (
    <div className="flex items-center">
      <Image
        src="https://i.postimg.cc/c4dWbmJJ/rubliexpess-Logo1-removebg-preview.png"
        alt="RubliExpress Logo"
        width={160}
        height={40}
        priority
      />
    </div>
  );
}
