export default [
	{
		path: '/user',
		layout: false,
		routes: [
			{
				path: '/user/login',
				layout: false,
				name: 'login',
				component: './user/Login',
			},
			{
				path: '/user',
				redirect: '/user/login',
			},
		],
	},

	///////////////////////////////////
	// DEFAULT MENU
	{
		path: '/dashboard',
		name: 'Dashboard',
		component: './TrangChu',
		icon: 'HomeOutlined',
	},
	{
		path: '/gioi-thieu',
		name: 'About',
		component: './TienIch/GioiThieu',
		hideInMenu: true,
	},
	{
		path: '/random-user',
		name: 'RandomUser',
		component: './RandomUser',
		icon: 'ArrowsAltOutlined',
	},

	// DANH MUC HE THONG
	// {
	// 	name: 'DanhMuc',
	// 	path: '/danh-muc',
	// 	icon: 'copy',
	// 	routes: [
	// 		{
	// 			name: 'ChucVu',
	// 			path: 'chuc-vu',
	// 			component: './DanhMuc/ChucVu',
	// 		},
	// 	],
	// },

	// bài tập trên lớp
	{
		path: '/todo-list',
		name: 'TodoList',
		component: './todoList',
		icon: 'UnorderedListOutlined',
	},
	{
		path: '/game-snn',
		name: 'GameSNN',
		component: './gameSNN',
		icon: 'SmileOutlined',
	},
	// QUẢN LÝ NHÂN VIÊN, DỊCH VỤ, LỊCH HẸN
	{
		name: 'QuanLy',
		path: '/quan-ly',
		icon: 'TeamOutlined',
		routes: [
			{
				name: 'NhanVien',
				path: 'nhan-vien',
				component: './nhanvien',
				icon: 'UserOutlined',
			},
			{
				name: 'DichVu',
				path: 'dich-vu',
				component: './dichvu',
				icon: 'AppstoreOutlined',
			},
			{
				name: 'LichHen',
				path: 'lich-hen',
				component: './lichhen',
				icon: 'CalendarOutlined',
			},
			{
				name: 'DanhGia',
				path: 'danh-gia',
				component: './DanhGia',
				icon: 'StarOutlined',
			},
			{
				name: 'ThongKe',
				path: 'thong-ke',
				component: './ThongKe',
				icon: 'BarChartOutlined',
			},
		],
	},

	{
		path: '/notification',
		routes: [
			{
				path: './subscribe',
				exact: true,
				component: './ThongBao/Subscribe',
			},
			{
				path: './check',
				exact: true,
				component: './ThongBao/Check',
			},
			{
				path: './',
				exact: true,
				component: './ThongBao/NotifOneSignal',
			},
		],
		layout: false,
		hideInMenu: true,
	},
	{
		path: '/',
	},
	{
		path: '/403',
		component: './exception/403/403Page',
		layout: false,
	},
	{
		path: '/hold-on',
		component: './exception/DangCapNhat',
		layout: false,
	},
	{
		component: './exception/404',
	},
];
