import SocialLogin from "./SocialLogin";

function App() {
  return (
    <main
      style={{
        display: "flex",
        flexDirection: "column",
        width: "370px",
        gap: "30px",
      }}
    >
      <SocialLogin
        name={"Facebook"}
        color={"blue"}
        class={"unhappy"}
      ></SocialLogin>
      <SocialLogin name={"Apple"} color={"black"} class={"happy"}></SocialLogin>
      <SocialLogin name={"Dribbble"} color={"pink"} class={"sad"}></SocialLogin>
      <SocialLogin
        name={"Twitch"}
        color={"purple"}
        class={"skull"}
      ></SocialLogin>
    </main>
  );
}

export default App;
