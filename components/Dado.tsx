import Image from 'next/image';

interface DadoProps {
  valor: number;
}

export default function Dado({ valor }: DadoProps) {
  return (
    <div className="border-2 border-gray-300 rounded-lg p-2 bg-white shadow-sm w-24 h-24 flex items-center justify-center">
      <Image 
        src={`/dados/dado${valor}.png`} 
        alt={`Dado ${valor}`} 
        width={80} 
        height={80}
        priority
      />
    </div>
  );
}