import "@/styles/globals.css";
import Head from "next/head";
import { Provider } from "react-redux";
import store from "@/components/redux/store";

export default function App({ Component, pageProps }) {
  return (
    <Provider store={store}>
      <Head>
        <title>AJIO Clone — Online Fashion Shopping</title>
        <meta
          name="description"
          content="AJIO clone built with Next.js and Tailwind CSS — browse fashion, products and your wishlist."
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>
      <Component {...pageProps} />
    </Provider>
  );
}
