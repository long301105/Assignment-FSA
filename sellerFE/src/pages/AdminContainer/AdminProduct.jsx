import { useEffect, useState } from "react";
import { Button, Table, Modal, Input, Form, Select, Space, Tooltip, Empty } from "antd";
import { EditOutlined, DeleteOutlined, PlusOutlined, SearchOutlined } from "@ant-design/icons";
import "./AdminProduct.css";

// Dummy data sản phẩm
const dummyProducts = [
  {
    id: 1,
    name: "Quần Siêu Hút Chân Không",
    category: "Quần",
    price: 1200000,
    stock: 50,
    status: 1, // 0 = Ngưng bán, 1 = Bán, 2 = Hết hàng
    imageUrl: "https://via.placeholder.com/120x80.png?text=EV+Charger"
  },
  {
    id: 2,
    name: "Pin Lithium 50kWh",
    category: "Pin",
    price: 5000000,
    stock: 20,
    status: 1,
    imageUrl: "https://via.placeholder.com/120x80.png?text=Battery"
  },
  {
    id: 3,
    name: "Xe Đạp VinMec",
    category: "Xe Đạp",
    price: 700000000,
    stock: 10,
    status: 1,
    imageUrl: "https://via.placeholder.com/120x80.png?text=EV+Car"
  }
];

const AdminProducts = () => {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [searchText, setSearchText] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [form] = Form.useForm();

  useEffect(() => {
    setProducts(dummyProducts);
    setFilteredProducts(dummyProducts);
  }, []);

  useEffect(() => {
    const filtered = products.filter(
      (p) =>
        (p.name ?? "").toLowerCase().includes(searchText.toLowerCase()) ||
        (p.category ?? "").toLowerCase().includes(searchText.toLowerCase())
    );
    setFilteredProducts(filtered);
  }, [searchText, products]);

  const handleSave = (values) => {
    if (editingProduct) {
      const updated = products.map((p) =>
        p.id === editingProduct.id ? { ...p, ...values } : p
      );
      setProducts(updated);
      setFilteredProducts(updated);
    } else {
      const newId = Math.max(0, ...products.map((p) => p.id)) + 1;
      const newProduct = { id: newId, ...values, status: 1 };
      const updated = [...products, newProduct];
      setProducts(updated);
      setFilteredProducts(updated);
    }

    setIsModalOpen(false);
    form.resetFields();
    setEditingProduct(null);
  };

  const handleDelete = (id) => {
    if (window.confirm("Bạn có chắc chắn muốn xóa sản phẩm này?")) {
      const updated = products.filter((p) => p.id !== id);
      setProducts(updated);
      setFilteredProducts(updated);
    }
  };

  const handleStatusChange = (id, newStatus) => {
    const updated = products.map((p) => (p.id === id ? { ...p, status: newStatus } : p));
    setProducts(updated);
    setFilteredProducts(updated);
  };

  const getStatusLabel = (status) => {
    switch (status) {
      case 0:
        return "Ngưng bán";
      case 1:
        return "Đang bán";
      case 2:
        return "Hết hàng";
      default:
        return "Không rõ";
    }
  };

  const columns = [
    { title: "Tên sản phẩm", dataIndex: "name", key: "name" },
    { title: "Danh mục", dataIndex: "category", key: "category" },
    {
      title: "Giá (VNĐ)",
      dataIndex: "price",
      key: "price",
      render: (p) => p?.toLocaleString() ?? "—"
    },
    { title: "Số lượng tồn", dataIndex: "stock", key: "stock" },
    {
      title: "Tình trạng",
      dataIndex: "status",
      key: "status",
      render: (status, record) => (
        <Select
          value={status}
          onChange={(value) => handleStatusChange(record.id, value)}
          size="small"
          style={{ minWidth: 140 }}
        >
          <Select.Option value={0}>Ngưng bán</Select.Option>
          <Select.Option value={1}>Đang bán</Select.Option>
          <Select.Option value={2}>Hết hàng</Select.Option>
        </Select>
      )
    },
    {
      title: "Hình ảnh",
      dataIndex: "imageUrl",
      key: "imageUrl",
      render: (u) =>
        u ? (
          <img
            src={u}
            alt="product"
            style={{ width: 100, height: 60, objectFit: "cover", borderRadius: 6 }}
          />
        ) : (
          "—"
        )
    },
    {
      title: "Thao tác",
      key: "actions",
      render: (_, record) => (
        <Space>
          <Tooltip title="Chỉnh sửa">
            <Button
              type="primary"
              size="small"
              icon={<EditOutlined />}
              onClick={() => {
                setEditingProduct(record);
                setIsModalOpen(true);
                form.setFieldsValue({ ...record });
              }}
            />
          </Tooltip>
          <Tooltip title="Xóa">
            <Button
              danger
              size="small"
              icon={<DeleteOutlined />}
              onClick={() => handleDelete(record.id)}
            />
          </Tooltip>
        </Space>
      )
    }
  ];

  return (
    <div className="admin-products">
      <div className="header">
        <h1>Quản lý sản phẩm (Demo)</h1>
        <p>Thêm, sửa, xóa và xem trạng thái sản phẩm</p>
      </div>

      <div className="actions-card">
        <Space style={{ marginBottom: 16 }}>
          <Input
            placeholder="Tìm kiếm theo tên hoặc danh mục..."
            prefix={<SearchOutlined />}
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            allowClear
          />
          <Button
            type="primary"
            icon={<PlusOutlined />}
            onClick={() => {
              setIsModalOpen(true);
              setEditingProduct(null);
              form.resetFields();
              form.setFieldsValue({ status: 1 });
            }}
          >
            Thêm sản phẩm
          </Button>
        </Space>
      </div>

      <div className="table-card">
        {filteredProducts.length === 0 ? (
          <Empty description="Không có sản phẩm nào" />
        ) : (
          <Table
            dataSource={filteredProducts}
            columns={columns}
            rowKey="id"
            pagination={false}
            scroll={{ x: 1000 }}
          />
        )}
      </div>

      <Modal
        title={editingProduct ? "Chỉnh sửa sản phẩm" : "Thêm sản phẩm"}
        open={isModalOpen}
        onCancel={() => {
          setIsModalOpen(false);
          form.resetFields();
          setEditingProduct(null);
        }}
        footer={null}
        width={600}
      >
        <Form form={form} layout="vertical" onFinish={handleSave}>
          <Form.Item name="name" label="Tên sản phẩm" rules={[{ required: true }]}>
            <Input />
          </Form.Item>
          <Form.Item name="category" label="Danh mục" rules={[{ required: true }]}>
            <Input />
          </Form.Item>
          <Form.Item name="price" label="Giá (VNĐ)" rules={[{ required: true }]}>
            <Input type="number" />
          </Form.Item>
          <Form.Item name="stock" label="Số lượng tồn" rules={[{ required: true }]}>
            <Input type="number" />
          </Form.Item>
          <Form.Item name="imageUrl" label="Hình ảnh (URL)">
            <Input placeholder="https://..." />
          </Form.Item>
          <div style={{ textAlign: "right" }}>
            <Button
              onClick={() => {
                setIsModalOpen(false);
                form.resetFields();
              }}
              style={{ marginRight: 8 }}
            >
              Hủy
            </Button>
            <Button type="primary" htmlType="submit">
              {editingProduct ? "Cập nhật" : "Thêm mới"}
            </Button>
          </div>
        </Form>
      </Modal>
    </div>
  );
};

export default AdminProducts;
