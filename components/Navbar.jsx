
import Link from "next/link";

export default function Navbar() {
    return (
        <nav>
            <Link href="/ssr">SSR</Link> | <Link href="/ssg">SSG</Link>
        </nav>
    );
}
