import DefineError from "../../components/DefineError"

function ErrorPage() {
  return (
   <DefineError errTitle="404" errMessage="The page you're looking for doesn't exist. Please check the URL and try again." />
  )
}

export default ErrorPage;