import {useRouter} from 'next/router';
import style from './index.module.css'
export default function Home() {
  const router = useRouter();
  const { q } = router.query
  return (
    <>
      <h1 className={style.h1}>인덱스{q}</h1>
      <h2 className={style.h2}>스타일적용</h2>
    </>
  );
   

}

