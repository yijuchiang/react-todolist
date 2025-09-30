import { useParams, useSearchParams, useLocation } from 'react-router-dom';

const Edit = () => {
  const { pathname, search} = useLocation()
  console.log( pathname ); // 字串 /edit
  console.log(search); // 字串 ?page=1

  return <div>Edit</div>
}

export default Edit