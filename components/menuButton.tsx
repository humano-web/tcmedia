import Link from "@/components/link";

type MenuButtonProps = {
  name: string;
  icon?: React.ReactNode;
};

const MenuButton = ({ name, icon }: MenuButtonProps) => {
  return (
    <Link href={`/${name.toLowerCase()}`}>
      <div
        className="relative items-center justify-center w-full h-8 md:flex lg:w-36 min-w-32 sm:h-9"
      >
        <div
          className="absolute items-center justify-start w-full gap-1 px-2 overflow-hidden transition-all duration-100 border-4 rounded-full hover:top-0 -top-1 hover:left-0 -left-1 md:flex border-tcgreen-dark dark:border-tcgreen bg-tcgreen dark:bg-tcgreen-dark short-shadow-green-dark group dark:short-shadow-green"
        >
          <div
            className="justify-start font-['Montserrat'] font-bold text-sm md:text-lg tracking-tighter text-tcgreen-dark dark:text-tcgreen"
          >
            {name}
          </div>
        </div>
      </div>
    </Link>
  );
};

export default MenuButton;
