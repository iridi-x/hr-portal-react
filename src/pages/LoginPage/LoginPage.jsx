// after successful login thunk we need to
// const from = location.state?.from?.pathname ?? "/dashboard"
// navigate(from, {replace: true });
//
// TODO:
//  1. Create Thunk
//  2. Add Form state and Validation
//

export default function LoginPage() {
  return (
    <>
      <section className="">
        <p>Please login</p>
        <input type="username"></input>
        <input type="password"></input>
      </section>
    </>
  );
}
