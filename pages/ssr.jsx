// Task 5: ssr page
import Head from "next/head";
import Layout from "../components/Layout";

export default function SSRPage({ data }) {
  return (
    <Layout>
      <Head>
        <title>SSR Example Page</title>
        <meta name="description" content="Server Side Rendering page" />
      </Head>

      <h1>SSR Page</h1>
      <pre>{JSON.stringify(data, null, 2)}</pre>
    </Layout>
  );
}

export async function getServerSideProps() {
  const res = await fetch("https://jsonplaceholder.typicode.com/posts/1");
  const data = await res.json();

  return {
    props: { data },
  };
}
