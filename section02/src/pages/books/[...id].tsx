import { useRouter } from "next/router";
export default function Page() {
  const router = useRouter();
  console.log(router);
  console.log(`pathname: ${router.pathname}`)
  const { id } = router.query;
  return <h1>Book {id}</h1>;
}
