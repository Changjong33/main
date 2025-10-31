import Porm from "../molecules/Porm";

function App() {
  return (
    <div>
      <Porm
        validations={["영문/숫자", "6~20자 내외"]}
        placeholder="아이디를 입력하세요."
      />
      <Porm
        validations={["영문", "숫자", "특수문자", "8~20자 내외"]}
        placeholder="비밀번호를 입력하세요."
      />
      <Porm validations={["이메일"]} placeholder="이메일을 입력하세요." />
    </div>
  );
}

export default App;
