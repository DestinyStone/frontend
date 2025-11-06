<template>
  <div style="display: flex; flex-flow: column; justify-content: center; height: 100%; width: 100%;">
    <el-card style="width: 500px; margin: 0 auto;">
      <template #header>
        <div class="card-header">
          <span>Register</span>
        </div>
      </template>
      <div>
        <el-form :model="form" :rules="rules" ref="form" label-width="100px" class="demo-ruleForm">
          <el-form-item label="Name" prop="name">
            <el-input v-model="form.name"></el-input>
          </el-form-item>
          <el-form-item label="E-mail" prop="mail">
            <el-input v-model="form.mail"></el-input>
          </el-form-item>
          <el-form-item label="Phone" prop="phone">
            <el-input v-model="form.phone"></el-input>
          </el-form-item>
          <el-form-item label="Address" prop="address">
            <el-input v-model="form.address"></el-input>
          </el-form-item>
          <el-form-item label="Password" prop="password">
            <el-input v-model="form.password" type="password"></el-input>
          </el-form-item>
          <el-form-item label="Confirm" prop="confirm">
            <el-input v-model="form.confirm"></el-input>
          </el-form-item>
        </el-form>
      </div>

      <template #footer>
        <div class="footer-buttons" style="display: flex; justify-content: end;">
          <el-button type="primary" @click="handlerSubmit">Register</el-button>
          <el-button @click="toLogin">Login</el-button>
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
        name: [{ required: true, message: 'Enter your Name', trigger: 'change' }],
        mail: [{ required: true, message: 'Enter your E-mail', trigger: 'change' }],
        phone: [{ required: true, message: 'Enter your Phone', trigger: 'change' }],
        password: [{ required: true, message: 'Enter your Password', trigger: 'change' }],
        confirm: [{ required: true, message: 'Enter your confirm', trigger: 'change' }],
      },
    }
  },
  methods: {
    toLogin() {
      window.location.href = "/login";
    },
    handlerSubmit() {
      this.$refs["form"].validate((valid) => {
        if (!valid) {
          return;
        }
        User.register(this.form).then(() => {
          this.$message.success("Register Success");
          setTimeout(() => {
            this.toLogin();
          }, 300);
        })
      });
    }
  }
}
</script>

<style scoped>

</style>
