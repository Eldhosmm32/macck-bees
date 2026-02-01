import Image from "next/image";
import Link from "next/link";

export const Logo = () => {
    return (
        <div>
            <Link href="/" className="flex items-center gap-1">
                <Image src="/logo.png" alt="logo" width={40} height={40} />
                <span className="flex flex-col">
                    <span className="text-sm font-bold leading-4">Macck</span>
                    <span className="text-lg font-bold  leading-4">Bees</span>
                </span>

            </Link>
        </div>
    );
}
