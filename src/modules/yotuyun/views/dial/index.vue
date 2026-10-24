<template>
	<cl-crud ref="Crud">
		<cl-row>
			<cl-refresh-btn />
			<cl-add-btn />
			<cl-multi-delete-btn />
			<cl-flex1 />
			<cl-search-key placeholder="搜索节点ID、设备ID" />
		</cl-row>

		<cl-row>
			<cl-table ref="Table" />
		</cl-row>

		<cl-row>
			<cl-flex1 />
			<cl-pagination />
		</cl-row>

		<cl-upsert ref="Upsert" />
	</cl-crud>
</template>

<script lang="ts" name="yotuyun-dial" setup>
import { useCrud, useTable, useUpsert } from '@cool-vue/crud';
import { useCool } from '/@/cool';

const { service } = useCool();

const Table = useTable({
	columns: [
		{ type: 'selection', width: 60 },
		{ label: '节点ID', prop: 'nodeID', minWidth: 150, showOverflowTooltip: true },
		{ label: '设备ID', prop: 'deviceID', minWidth: 150, showOverflowTooltip: true },
		{
			label: '线路配置',
			prop: 'lines',
			minWidth: 200,
			showOverflowTooltip: true,
			component: { name: 'cl-editor-preview' }
		},
		{ label: '创建时间', prop: 'createTime', sortable: 'desc', minWidth: 160 },
		{ label: '操作', type: 'op', buttons: ['edit', 'delete'] }
	]
});

const Upsert = useUpsert({
	dialog: { width: '700px' },
	items: [
		{
			label: '节点ID',
			prop: 'nodeID',
			required: true,
			component: { name: 'el-input' }
		},
		{
			label: '设备ID',
			prop: 'deviceID',
			required: true,
			component: { name: 'el-input' }
		},
		{
			label: '拨号线路配置',
			prop: 'lines',
			help: 'JSON 格式的线路配置',
			component: { name: 'cl-editor-monaco' }

			// component: { name: 'el-input', props: { type: 'textarea', rows: 8 } }
			// component: { name: 'cl-editor-json' }
		}
	]
});

const Crud = useCrud({ service: service.yotuyun.dial }, app => {
	app.refresh();
});
</script>
