import { useEffect, useState } from "react"
import {
  Button,
  Table,
  Modal,
  Input,
  Form,
  Select,
  Space,
  Tooltip,
  Empty,
  Upload,
  message,
} from "antd"
import {
  EditOutlined,
  DeleteOutlined,
  PlusOutlined,
  SearchOutlined,
} from "@ant-design/icons"

import {
  getAllProducts,
  createProduct,
  updateProduct,
  deleteProduct,
} from "../../api/Product"
import { getActiveCategories } from "../../api/Category"
import "./AdminProduct.css"

/* ================= MAP DATA ================= */
const mapProductFromApi = (p) => ({
  id: p.id,
  productName: p.productName,
  categoryId: p.categoryId ? Number(p.categoryId) : null, // đảm bảo kiểu number
  category: p.categoryName,
  price: p.price,
  stockQuantity: p.stockQuantity,
  imageUrl: p.imageUrl,
  description: p.description,
})

const AdminProducts = () => {
  const [products, setProducts] = useState([])
  const [filteredProducts, setFilteredProducts] = useState([])
  const [searchText, setSearchText] = useState("")
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingProduct, setEditingProduct] = useState(null)
  const [categories, setCategories] = useState([])

  const [form] = Form.useForm()
  const [pagination, setPagination] = useState({
    current: 1,
    pageSize: 10,
  })
  useEffect(() => {
    setPagination(prev => ({ ...prev, current: 1 }))
  }, [searchText])

  /* ================= FETCH ================= */
  const fetchProducts = async () => {
    try {
      const data = await getAllProducts()
      const mapped = data.map(mapProductFromApi)
      setProducts(mapped)
      setFilteredProducts(mapped)
    } catch (err) {
      console.error(err)
      message.error("Không tải được sản phẩm")
    }
  }

  const fetchCategories = async () => {
    try {
      const data = await getActiveCategories()
      setCategories(data)
    } catch (err) {
      console.error("Fetch categories error", err)
      message.error("Không tải được danh mục")
    }
  }

  useEffect(() => {
    const fetchAllData = async () => {
      await fetchProducts()
      await fetchCategories()
    }
    fetchAllData()
  }, [])

  /* ================= SEARCH ================= */
  const removeVietnameseTones = (str = "") =>
    str
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/đ/g, "d")
      .replace(/Đ/g, "D")
      .toLowerCase()

  useEffect(() => {
    const keyword = removeVietnameseTones(searchText)
    const filtered = products.filter((p) => {
      const productName = removeVietnameseTones(p.productName ?? "")
      const category = removeVietnameseTones(p.category ?? "")
      return productName.includes(keyword) || category.includes(keyword)
    })
    setFilteredProducts(filtered)
  }, [searchText, products])

  /* ================= AUTO-FILL FORM WHEN EDIT ================= */
  useEffect(() => {
    if (editingProduct && categories.length > 0) {
      form.setFieldsValue({
        productName: editingProduct.productName,
        price: editingProduct.price,
        stockQuantity: editingProduct.stockQuantity,
        categoryId: editingProduct.categoryId, // auto-select current category
        description: editingProduct.description,
        image: [], // Upload không reset
      })
    }
  }, [editingProduct, categories, form])

  /* ================= SAVE ================= */
  const handleSave = async (values) => {
    try {
      const imageFile =
        values.image && values.image.length > 0
          ? values.image[0].originFileObj
          : null

      const payload = {
        productName: values.productName,
        price: values.price,
        stockQuantity: values.stockQuantity,
        categoryId: values.categoryId,
        description: values.description,
        // image: imageFile, // nếu null => giữ ảnh cũ
      }
      if(imageFile){
        payload.image = imageFile
      }

      // Kiểm tra categoryId hợp lệ
      if (!categories.find((c) => c.id === values.categoryId)) {
        message.error("Danh mục không hợp lệ")
        return
      }

      if (editingProduct) {
        await updateProduct(editingProduct.id, payload)
        message.success("Cập nhật sản phẩm thành công")
      } else {
        if (!imageFile) {
          message.error("Ảnh là bắt buộc khi tạo sản phẩm mới")
          return
        }
        await createProduct(payload)
        message.success("Thêm sản phẩm thành công")
      }

      await fetchProducts()
      setIsModalOpen(false)
      setEditingProduct(null)
      form.resetFields()
    } catch (err) {
      console.error("Save product error", err)
      message.error("Lưu sản phẩm thất bại")
    }
  }

  /* ================= DELETE ================= */
  const handleDelete = async (id) => {
    if (!window.confirm("Bạn có chắc chắn muốn xóa sản phẩm này?")) return
    try {
      await deleteProduct(id)
      setProducts((prev) => prev.filter((p) => p.id !== id))
      setFilteredProducts((prev) => prev.filter((p) => p.id !== id))
      message.success("Xóa thành công")
    } catch (err) {
      console.error(err)
      message.error("Xóa thất bại")
    }
  }

  /* ================= TABLE ================= */
  const columns = [
    { title: "Tên sản phẩm", dataIndex: "productName" },
    { title: "Danh mục", dataIndex: "category" },
    {
      title: "Giá",
      dataIndex: "price",
      render: (p) =>  p?.toLocaleString("vi-VN", { style: "currency", currency: "VND" }) || "—",
    },
    { title: "Tồn kho", dataIndex: "stockQuantity" },
    {
      title: "Hình ảnh",
      dataIndex: "imageUrl",
      render: (url) =>
        url ? (
          <img
            src={url}
            alt=""
            style={{
              width: 80,
              height: 50,
              objectFit: "cover",
              borderRadius: 6,
            }}
          />
        ) : (
          "—"
        ),
    },
    {
      title: "Thao tác",
      render: (_, record) => (
        <Space>
          <Tooltip title="Sửa">
            <Button
              type="primary"
              size="small"
              icon={<EditOutlined />}
              onClick={() => {
                setEditingProduct(record)
                setIsModalOpen(true)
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
      ),
    },
  ]

  return (
    <div className="admin-products">
      <div className="header">
        <h1>Quản lý sản phẩm</h1>
      </div>

      <Space style={{ marginBottom: 16 }}>
        <Input
          placeholder="Tìm kiếm..."
          prefix={<SearchOutlined />}
          allowClear
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
        />
        <Button
          type="primary"
          icon={<PlusOutlined />}
          onClick={() => {
            setIsModalOpen(true)
            setEditingProduct(null)
            form.resetFields()
          }}
        >
          Thêm sản phẩm
        </Button>
      </Space>

      {filteredProducts.length === 0 ? (
        <Empty />
      ) : (
        <Table
          dataSource={filteredProducts}
          columns={columns}
          rowKey="id"
          pagination={{
            current: pagination.current,
            pageSize: pagination.pageSize,
            total: filteredProducts.length,
            showSizeChanger: true,
            pageSizeOptions: [10, 20, 50, 100],
            showTotal: (total) => `Tổng ${total} sản phẩm`,
            onChange: (page, pageSize) => {
              setPagination({
                current: page,
                pageSize,
              })
            },
          }}
        />

      )}

      {/* ================= MODAL ================= */}
      <Modal
        open={isModalOpen}
        title={editingProduct ? "Cập nhật sản phẩm" : "Thêm sản phẩm"}
        footer={null}
        onCancel={() => {
          setIsModalOpen(false)
          setEditingProduct(null)
          form.resetFields()
        }}
      >
        <Form form={form} layout="vertical" onFinish={handleSave}>
          <Form.Item
            name="productName"
            label="Tên sản phẩm"
            rules={[{ required: true }]}
          >
            <Input />
          </Form.Item>

          <Form.Item
            name="categoryId"
            label="Danh mục"
            rules={[
              { required: true, message: "Vui lòng chọn danh mục" },
              {
                validator(_, value) {
                  if (!value) return Promise.reject("Vui lòng chọn danh mục")
                  if (!categories.find((c) => c.id === value)) {
                    return Promise.reject("Danh mục không hợp lệ")
                  }
                  return Promise.resolve()
                },
              },
            ]}
          >
            <Select
              key={categories.map((c) => c.id).join("-")}
              placeholder="Chọn danh mục"
              loading={categories.length === 0}
              showSearch
              optionFilterProp="label"
              dropdownStyle={{ maxHeight: 220, overflow: "auto" }}
              options={categories.map((c) => ({ value: Number(c.id), label: c.name }))}
              filterOption={(input, option) =>
                option.label.toLowerCase().includes(input.toLowerCase())
              }
            />
          </Form.Item>

          <Form.Item
            name="price"
            label="Giá"
            rules={[{ required: true }]}
          >
            <Input type="number" />
          </Form.Item>

          <Form.Item
            name="stockQuantity"
            label="Tồn kho"
            rules={[{ required: true }]}
          >
            <Input type="number" />
          </Form.Item>

          <Form.Item name="description" label="Mô tả">
            <Input.TextArea rows={3} />
          </Form.Item>

          {editingProduct?.imageUrl && (
            <div style={{ marginBottom: 8 }}>
              <div style={{ fontSize: 12, color: "#888" }}>Ảnh hiện tại:</div>
              <img
                src={editingProduct.imageUrl}
                alt=""
                style={{
                  width: 120,
                  height: 80,
                  objectFit: "cover",
                  borderRadius: 6,
                  border: "1px solid #eee",
                }}
              />
            </div>
          )}

          <Form.Item
            name="image"
            label="Hình ảnh"
            valuePropName="fileList"
            getValueFromEvent={(e) => e?.fileList}
            rules={
              editingProduct
                ? [] // update => không required
                : [{ required: true, message: "Vui lòng chọn ảnh" }]
            }
          >
            <Upload beforeUpload={() => false} maxCount={1} listType="picture">
              <Button>Chọn ảnh</Button>
            </Upload>
          </Form.Item>

          <div style={{ textAlign: "right" }}>
            <Button
              onClick={() => {
                setIsModalOpen(false)
                setEditingProduct(null)
                form.resetFields()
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
  )
}

export default AdminProducts
