<template>
  <div>
    <el-card style="width: 500px; margin: 0 auto; margin-top: 80px;">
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
        </el-form>
      </div>

      <template #footer>
        <div class="footer-buttons" style="display: flex; justify-content: end;">
          <el-button type="primary" @click="handlerSubmit">Save</el-button>
          <el-button @click="toLogin">Cancel</el-button>
        </div>
      </template>
    </el-card>
  </div>
</template>

<script>
import User from "../api/User";

export default {
  name: "YouView",
  data() {
    return {
      showSubmit: true,
      form: {},
      rules: {
        name: [{ required: true, message: 'Enter your Name', trigger: 'change' }],
        mail: [{ required: true, message: 'Enter your E-mail', trigger: 'change' }],
        phone: [{ required: true, message: 'Enter your Phone', trigger: 'change' }],
        password: [{ required: true, message: 'Enter your Password', trigger: 'change' }],
      },
    }
  },
  methods: {
    onLoad() {
      let userStr = localStorage.getItem("token");
      if (!userStr) {
        window.location.href = "/login";
        return;
      }
      this.form = JSON.parse(userStr);
    },
    toLogin() {
      window.location.href = "/contact";
    },
    handlerSubmit() {
      this.$refs["form"].validate((valid) => {
        if (!valid) {
          return;
        }
        User.update(this.form).then(() => {
          this.$message.success("Operator Success");
          localStorage.setItem("token", JSON.stringify(this.form));
        })
      });
    }
  },
  created() {
    this.onLoad();
  }
}
</script>

<style scoped>

</style>
