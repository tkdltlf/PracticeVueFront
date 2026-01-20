<script setup lang="ts">
type User = {
  authCode: number;
  phoneNumber: string;
  regdt: string;
  useYn: string;
  userSeq: number;
  usrId: string;
  usrNm: string;
};

type Props = {
  users: User[];
  loading: boolean;
  error: string;
};

type Emits = {
  (e: "save",  userId: string ): void
  (e: "update", userId: string ): void
}

const authLabel: Record<number, string> = {
  1: "팀장",
  2: "과장",
  3: "대리",
  4: "사원",
};


const props = defineProps<Props>();
const emit = defineEmits<Emits>()
</script>

<template>
  <div class="overflow-x-auto">
    <table class="table table-xs">
      <thead>
        <tr>
          <th>No</th>
          <th>User ID</th>
          <th>Name</th>
          <th>Auth</th>
          <th>Phone</th>
          <th>Reg Date</th>
          <th>Use</th>
        </tr>
      </thead>
      <tbody>
        <tr v-if="props.loading">
          <td colspan="7">Loading...</td>
        </tr>
        <tr v-else-if="props.error">
          <td colspan="7">{{ props.error }}</td>
        </tr>
        <tr v-else-if="props.users.length === 0">
          <td colspan="7">No data</td>
        </tr>
        <tr v-else v-for="(user, idx) in props.users" :key="user.userSeq">
          <th>{{ idx + 1 }}</th>
          <td>{{ user.usrId }}</td>
          <td>{{ user.usrNm }}</td>
          <td>{{ authLabel[user.authCode] ?? "-" }}</td>
          <td>{{ user.phoneNumber }}</td>
          <td>{{ user.regdt }}</td>
          <td><button class="btn" @click="emit('update', user.usrId)">관리</button></td>
        </tr>
      </tbody>
    </table>
  </div>
</template>
