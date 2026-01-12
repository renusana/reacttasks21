// Task 6: ssg page
import Head from "next/head";
import Layout from "../components/Layout";

export default function SSGPage({ data }) {
  return (
    <Layout>
      <Head>
        <title>SSG Example Page</title>
        <meta name="description" content="Static Site Generation page" />
      </Head>

      <h1>SSG Page</h1>
      <pre>{JSON.stringify(data, null, 2)}</pre>
    </Layout>
  );
}

export async function getStaticProps() {
  const res = await fetch("https://jsonplaceholder.typicode.com/posts/1");
  const data = await res.json();

  return {
    props: { data },
  };
}

