import { useEffect, useState } from "react"
import {
  Drawer,
  List,
  Button,
  Image,
  Space,
  Typography,
  InputNumber,
  Divider,
  Popconfirm,
  Empty,
  Spin,
  message,
} from "antd"
import {
  DeleteOutlined,
  ShoppingCartOutlined,
  PlusOutlined,
} from "@ant-design/icons"

import {
  getAllCart,
  addCart,
  removeCartItem,
  clearCart,
  updateCartItem,
} from "../../../api/Cart"

const { Text, Title } = Typography

const Cart = ({ open, onClose }) => {
  const [cart, setCart] = useState({
    items: [],
    totalPrice: 0,
    totalItems: 0,
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("");
  

  useEffect(() => {
    if (open) fetchCart()
  }, [open])

  const fetchCart = async () => {
    try {
      setLoading(true)
      const data = await getAllCart()

      // phòng khi BE trả null
      setCart({
        items: data?.items || [],
        totalPrice: data?.totalPrice || 0,
        totalItems: data?.totalItems || 0,
      })
    } catch (error) {
      console.error("Fetch cart error:", error)
    } finally {
      setLoading(false)
    }
  }

  // ADD CART
  const handleAddCart = async (productId, quantity = 1) => {
    setError("");
    try {
      await addCart(productId, quantity)
      message.success("Đã thêm vào giỏ hàng")
      fetchCart()
    } catch(err) {
       const errorMsg = err?.response?.data?.message || err?.response?.data?.error || "Thêm giỏ hàng thất bại";
        message.error(errorMsg);
        setError(errorMsg);
    }
  }

  // UPDATE QUANTITY
  const handleUpdateItem = async (itemId, quantity) => {
    if (quantity <= 0) return
    await updateCartItem(itemId, quantity)
    fetchCart()
  }

  // REMOVE SINGLE ITEM
  const handleRemoveSingleItem = async (itemId) => {
    await removeCartItem(itemId)
    fetchCart()
  }

  // CLEAR CART
  const handleClearCart = async () => {
    await clearCart()
    setCart({
      items: [],
      totalPrice: 0,
      totalItems: 0,
    })
  }
  const handleSubmit =() =>{
    message.success("Đã ghi nhận thanh toán");
  }

  return (
    <Drawer
      title={
        <Space>
          <ShoppingCartOutlined />
          <span>Giỏ hàng</span>
        </Space>
      }
      placement="right"
      width={420}
      open={open}
      onClose={onClose}
      destroyOnClose
    >
      {loading ? (
        <Spin />
      ) : cart.items.length === 0 ? (
        <Empty description="Giỏ hàng trống" />
      ) : (
        <>
          <List
            itemLayout="horizontal"
            dataSource={cart.items}
            renderItem={(item) => (
              <List.Item
                actions={[
                  <Button
                    type="text"
                    icon={<PlusOutlined />}
                    onClick={() =>
                      handleAddCart(item.productId, 1)
                    }
                  />,
                  <Popconfirm
                    title="Xóa sản phẩm?"
                    onConfirm={() =>
                      handleRemoveSingleItem(item.itemId)
                    }
                  >
                    <Button
                      type="text"
                      danger
                      icon={<DeleteOutlined />}
                    />
                  </Popconfirm>,
                ]}
              >
                <List.Item.Meta
                  avatar={
                    <Image
                      width={64}
                      height={64}
                      src={item.imageUrl}
                      style={{
                        objectFit: "cover",
                        borderRadius: 6,
                      }}
                    />
                  }
                  title={<Text strong>{item.productName}</Text>}
                  description={
                    <Space direction="vertical" size={4}>
                      <Text type="danger">
                        {item.price.toLocaleString()} ₫
                      </Text>

                      <InputNumber
                        min={1}
                        value={item.quantity}
                        onChange={(value) =>
                          handleUpdateItem(item.itemId, value)
                        }
                      />
                    </Space>
                  }
                />

                <Text strong>
                  {item.subtotal.toLocaleString()} ₫
                </Text>
              </List.Item>
            )}
          />

          <Divider />

          <Space direction="vertical" style={{ width: "100%" }}>
            <Space
              style={{
                width: "100%",
                justifyContent: "space-between",
              }}
            >
              <Text>Tổng tiền:</Text>
              <Title level={4} style={{ margin: 0 }}>
                {cart.totalPrice.toLocaleString()} ₫
              </Title>
            </Space>

            <Space style={{ width: "100%" }}>
              <Popconfirm
                title="Xóa toàn bộ giỏ hàng?"
                onConfirm={handleClearCart}
              >
                <Button block>Xóa giỏ</Button>
              </Popconfirm>

              <Button type="primary" danger block onClick={handleSubmit}>
                Thanh toán
              </Button>
            </Space>
          </Space>
        </>
      )}
    </Drawer>
  )
}

export default Cart
