import Image from "next/image";
import styles from "./page.module.css";

export default function Home() {
	return (
		<div className={styles.page}>
			<main className={styles.main}>
				<h1>Workshop Next Js</h1>
				<img src='https://media.geeksforgeeks.org/wp-content/uploads/20240125175516/What-is-homepage.webp' />
			</main>
			<footer className={styles.footer}></footer>
		</div>
	);
}
