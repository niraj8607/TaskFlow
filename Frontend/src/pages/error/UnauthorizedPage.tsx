import DefineError from "../../components/DefineError";

function UnauthorizedPage() {
  return (
    <DefineError errTitle="Access Denied" errMessage="You don't have permission to access this page. Please contact your administrator if you think this is a mistake." />
  )
}

export default UnauthorizedPage;