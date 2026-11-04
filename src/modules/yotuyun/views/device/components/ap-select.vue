<template>
	<el-select
		:model-value="modelValue"
		placeholder="请选择"
		clearable
		style="width: 100%"
		@update:model-value="onChange"
	>
		<el-option v-for="(item, i) in list" :key="i" :label="item.label" :value="item.value" />
	</el-select>
</template>

<!-- name 必须填写且唯一 -->
<script setup lang="ts" name="ap-select">
import { useCrud } from '@cool-vue/crud';
import { ElMessage } from 'element-plus';
import { computed, unref } from 'vue';
import { CrudProps } from '/#/crud';

const props = defineProps({
	...CrudProps,
	modelValue: null,
	options: null
});

const emit = defineEmits(['update:modelValue', 'change']);

const Crud = useCrud();

// 选项列表（支持传 ref 或普通数组）
const list = computed(() => unref(props.options) || []);

// 选择后先持久化到后端，成功后再更新本地值（与 cl-switch 保持一致）
function onChange(val: any) {
	Crud.value?.service
		// @ts-ignore
		.update({ id: props.scope.id, [props.prop]: val })
		.then(() => {
			emit('update:modelValue', val);
			emit('change', val);
			ElMessage.success('更新成功');
		})
		.catch((err: any) => {
			ElMessage.error(err.message);
		});
}
</script>
