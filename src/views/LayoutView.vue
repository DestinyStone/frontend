<template>
  <div style="display: flex; flex-flow: column; height: 100%;">
    <el-card>
      <div style="display: flex; justify-content: space-between;">
        <div>Contacts</div>
        <div>
          <el-dropdown @command="handleCommand">
            <span>{{ user.name }}</span>
            <template #dropdown>
              <el-dropdown-menu>
                <el-dropdown-item command="logout">Logout</el-dropdown-item>
              </el-dropdown-menu>
            </template>
          </el-dropdown>
        </div>
      </div>
    </el-card>
    <div style="display: flex; flex: 1;">
      <el-menu
          style="width: 200px;"
          default-active="index"
          :router="true"
          class="el-menu-vertical-demo"
      >
        <el-menu-item index="contact">
          <el-icon><house></house></el-icon>
          <template #title>Contact List</template>
        </el-menu-item>
        <el-menu-item index="user">
          <el-icon><user /></el-icon>
          <template #title>You</template>
        </el-menu-item>
      </el-menu>
      <div style="flex: 1">
        <router-view></router-view>
      </div>
    </div>
  </div>
</template>

<script>
import {House, User} from "@element-plus/icons";
export default {
  name: "LayoutView",
  components: {User, House},
  data() {
    return {
      user: {}
    }
  },
  methods: {
    onLoad() {
      let userStr = localStorage.getItem("token");
      if (!userStr) {
        window.location.href = "/login";
        return;
      }
      this.user = JSON.parse(userStr);
    },
    handleCommand(cmd) {
      if (cmd === 'logout') {
        localStorage.clear()
        this.$message.success("Login Success");
        setTimeout(() => {
          window.location.href = "/login"
        }, 500);
      }
    }
  },
  mounted() {
    this.onLoad();
  }
}
</script>

<style scoped>

</style>
