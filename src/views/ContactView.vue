<template>
  <div style="padding: 10px">
    <div style="display: flex;justify-content: space-between; margin-top: 20px;">
      <div>
        <el-button @click="openSave" type="primary" class="btn-custom">Add Contacts</el-button>
      </div>
    </div>
    <div style="padding: 10px 0;"></div>
    <el-table
        :data="data"
        border
        header-row-class-name="header-row-custom"
        style="width: 100%">
      <el-table-column prop="name" label="Name" align="center"></el-table-column>
      <el-table-column prop="mail" label="E-mail" align="center"></el-table-column>
      <el-table-column  prop="phone" label="Phone"  align="center"></el-table-column>
      <el-table-column  prop="address" label="Address"  align="center"></el-table-column>
      <el-table-column label="" fixed="right" align="center" width="240">
        <template #default="{row}">
          <div style="display: flex; justify-content: space-around; flex-flow: wrap">
            <el-button @click="openUpdate(row)">Edit</el-button>
            <el-button type="danger" @click="openDelete(row)">Delete</el-button>
          </div>
        </template>
      </el-table-column>
    </el-table>

    <el-dialog
        v-model="showSubmit"
        :title="currentId ? 'Edit' : 'Add'"
        width="1000px"
        top="30px"
        :before-close="handlerClose">
      <div>
        <el-form :model="form" :rules="rules" ref="form" label-width="100px" class="demo-ruleForm">
          <el-form-item label="UID" prop="uid">
            <el-input v-model="form.uid"></el-input>
          </el-form-item>
          <el-form-item label="Name" prop="name">
            <el-input :disabled="form.uid" v-model="form.name"></el-input>
          </el-form-item>
          <el-form-item label="E-mail" prop="mail">
            <el-input :disabled="form.uid" v-model="form.mail"></el-input>
          </el-form-item>
          <el-form-item label="Phone" prop="phone">
            <el-input :disabled="form.uid" v-model="form.phone"></el-input>
          </el-form-item>
          <el-form-item label="Address" prop="address">
            <el-input :disabled="form.uid" v-model="form.address"></el-input>
          </el-form-item>
        </el-form>
      </div>
      <span slot="footer" class="dialog-footer">
        <div style="display: flex; justify-content: center;">
          <el-button @click="handlerClose">取 消</el-button>
          <el-button type="primary" @click="submitHandler">提 交</el-button>
        </div>
      </span>
    </el-dialog>
  </div>
</template>

<script>
import Contact from "../api/Contact";

export default {
  name: "ContactManager",
  data() {
    return {
      form: {},
      rules: {
        name: [{ required: true, message: 'Enter your Name', trigger: 'change' }],
      },
      reload: 0,
      data: [],
      query: {},
      showSubmit: false,
      currentId: null,
    }
  },
  methods: {
    submitHandler() {
      if (this.form.uid) {
        Contact.saveByUid(this.form.uid).then(() => {
          this.$message.success("Operator Success");
          this.handlerClose();
          this.onLoad();
        });
        return;
      }

      this.$refs["form"].validate((valid) => {
        if (valid) {
          if (this.currentId) {
            Contact.update(this.form).then(() => {
              this.$message.success("Operator Success");
              this.handlerClose();
              this.onLoad();
            });
            return;
          }
          Contact.save(this.form).then(() => {
            this.$message.success("Operator Success");
            this.handlerClose();
            this.onLoad();
          });
        }
      });
    },
    handlerClose() {
      this.showSubmit = false;
    },
    openDelete(row) {
      Contact.delete(row.id).then(() => {
        this.$message.success("Delete");
        this.onLoad();
      })
    },
    openUpdate(data) {
      this.currentId = data.id;
      this.showSubmit = true;
      this.form = JSON.parse(JSON.stringify(data));
    },
    openSave() {
      this.currentId = null;
      this.showSubmit = true;
      this.form = {};
    },
    onLoad() {
      Contact.list(this.query).then(res => {
        this.data = res.data.contacts;
      })
    }
  },
  created() {
    this.onLoad();
  }
}
</script>

<style scoped>
.avatar-uploader .avatar {
  width: 228px;
  height: 178px;
  display: block;
}
</style>
<style>
.avatar-uploader .el-upload {
  border: 1px dashed var(--el-border-color);
  border-radius: 6px;
  cursor: pointer;
  position: relative;
  overflow: hidden;
  transition: var(--el-transition-duration-fast);
}

.avatar-uploader .el-upload:hover {
  border-color: var(--el-color-primary);
}

.el-icon.avatar-uploader-icon {
  font-size: 28px;
  color: #8c939d;
  width: 178px;
  height: 178px;
  text-align: center;
}
</style>
