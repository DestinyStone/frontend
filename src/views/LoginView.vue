<template>
  <div style="display: flex; flex-flow: column; justify-content: center; height: 100%; width: 100%;">
    <el-card style="width: 500px; margin: 0 auto;">
      <template #header>
        <div class="card-header">
          <span>Login</span>
        </div>
      </template>
      <div>
        <el-form :model="form" :rules="rules" ref="form" class="demo-ruleForm">
          <el-form-item label="" prop="account">
            <el-input v-model="form.account" placeholder="UID/Name/E-mail/Phone"></el-input>
          </el-form-item>
          <el-form-item label="" prop="password">
            <el-input v-model="form.password" type="password" placeholder="Password"></el-input>
          </el-form-item>
        </el-form>
      </div>

      <template #footer>
        <div class="footer-buttons" style="display: flex; justify-content: end;">
          <el-button type="primary" @click="handlerSubmit">Login</el-button>
          <el-button @click="toRegister">Register</el-button>
        </div>
      </template>
    </el-card>
  </div>
</template>

<script>
import User from "../api/User";

export default {
  name: "LoginView",
  data() {
    return {
      showSubmit: true,
      form: {},
      rules: {
        account: [{ required: true, message: 'Enter your UID/Name/E-mail/Phone', trigger: 'change' }],
        password: [{ required: true, message: 'Enter your Password', trigger: 'change' }],
      },
    }
  },
  methods: {
    toRegister() {
      window.location.href = "/register";
    },
    toHome() {
      window.location.href = "/contact";
    },
    handlerSubmit() {
      this.$refs["form"].validate((valid) => {
        if (!valid) {
          return;
        }
        User.login(this.form).then((res) => {
          localStorage.setItem("token", JSON.stringify(res.data.contact))
          this.$message.success("Login Success");
          setTimeout(() => {
            this.toHome()
          }, 300);
        })
      });
    }
  }
}
</script>

<style scoped>

</style>
