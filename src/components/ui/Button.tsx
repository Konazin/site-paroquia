import Link from 'next/link';

interface ButtonProps {
  href: string;
  variant?: 'primary' | 'gold' | 'outline';
  children: React.ReactNode;
  className?: string;
}

export default function Button({ href, variant = 'primary', children, className = '' }: ButtonProps) {
  // Estilos base comuns a todos os botões
  const baseStyles = "inline-block cursor-pointer no-underline transition-all duration-300 text-center";
  
  // Variantes de estilo (ajustadas para o design da paróquia)
  const variants = {
    primary: "font-sans text-[11px] font-medium tracking-[0.08em] bg-[#1B2A4A] text-white py-[10px] px-6 rounded-[3px] hover:bg-[#1B2A4A]/90",
    gold: "font-sans text-[10px] font-medium tracking-[0.1em] bg-transparent text-[#1a1a1a] border-[1.5px] border-[#C9A84C] py-2.5 px-[20px] hover:bg-[#C9A84C] hover:text-white",
    outline: "font-sans text-[10px] font-medium tracking-[0.1em] bg-transparent text-[#1a1a1a] border-[1.5px] border-[#ccc] py-2.5 px-[20px] hover:border-[#1B2A4A] hover:text-[#1B2A4A]"
  };

  return (
    <Link 
      href={href} 
      className={`${baseStyles} ${variants[variant]} ${className}`}
    >
      {children}
    </Link>
  );
}