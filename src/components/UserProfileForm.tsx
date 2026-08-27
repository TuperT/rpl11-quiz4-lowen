import { Button, Card, Checkbox, DatePicker, Divider, Flex, Form, Input, message, Modal, Radio, Result, Space } from "antd"
import { useForm } from "antd/es/form/Form"
import Paragraph from "antd/es/typography/Paragraph"
import Title from "antd/es/typography/Title"
import { Mail, MailPlus, PencilIcon, RotateCcw, Send } from "lucide-react"
import { useState } from "react"

const UserProfileForm: React.FC = () => {
    const [isModalOpen, setIsModalOpen] = useState(false)
    const [form] = useForm()

    const handleSubmit = () => {
        setIsModalOpen(true)
    }

    return (
        <>
        <Modal
        open={isModalOpen}
        onCancel={() => {
            form.resetFields()
            setIsModalOpen(false)
        }}
        footer={
            <Space>
                <Button onClick={() => setIsModalOpen(false)}>
                    <PencilIcon size={16} /> Edit
                </Button>

                <Button type="primary" onClick={() => {
                    form.resetFields()
                    setIsModalOpen(false)
                }}>
                    <MailPlus size={16} /> File another entry
                </Button>
            </Space>
        }
        >
            <>
            <Result 
            status="success"
            title="Data successfully submitted"
            styles={{
                title: {
                    fontWeight: "600"
                }
            }}
            />

            <Space.Compact orientation="vertical" style={{ width: "100%" }}>
                <Flex justify="space-between">
                    <Paragraph styles={{ root: { fontSize: "1rem" }}} type="secondary">Full Name:</Paragraph>
                    <Paragraph styles={{ root: { fontSize: "1rem" }}}>{Form.useWatch('full_name', form)}</Paragraph>
                </Flex>

                <Divider size="small" />

                <Flex justify="space-between">
                    <Paragraph styles={{ root: { fontSize: "1rem" }}} type="secondary">Email:</Paragraph>
                    <Paragraph styles={{ root: { fontSize: "1rem" }}}>{Form.useWatch('email', form)}</Paragraph>
                </Flex>

                <Divider size="small" />

                <Flex justify="space-between">
                    <Paragraph styles={{ root: { fontSize: "1rem" }}} type="secondary">Phone Number:</Paragraph>
                    <Paragraph styles={{ root: { fontSize: "1rem" }}}>{Form.useWatch('phone_number', form)}</Paragraph>
                </Flex>

                <Divider size="small" />

                <Flex justify="space-between">
                    <Paragraph styles={{ root: { fontSize: "1rem" }}} type="secondary">Gender:</Paragraph>
                    <Paragraph styles={{ root: { fontSize: "1rem" }}}>{Form.useWatch('gender', form)}</Paragraph>
                </Flex>

                <Divider size="small" />

                <Flex justify="space-between">
                    <Paragraph styles={{ root: { fontSize: "1rem" }}} type="secondary">Date Of Birth:</Paragraph>
                    <Paragraph styles={{ root: { fontSize: "1rem" }}}>
                        {Form.useWatch('DOB', form)?.format('DD MMMM YYYY')}
                    </Paragraph>
                </Flex>

                <Divider size="small" />

                <Flex justify="space-between">
                    <Paragraph styles={{ root: { fontSize: "1rem" }}} type="secondary">Occupation:</Paragraph>
                    <Paragraph styles={{ root: { fontSize: "1rem" }}}>{Form.useWatch('occupation', form)}</Paragraph>
                </Flex>

                <Divider size="small" />

                <Flex vertical>
                    <Paragraph styles={{ root: { fontSize: "1rem", margin: 0 }}} type="secondary">Bio:</Paragraph>
                    <Paragraph styles={{ root: { fontSize: "1rem" }}}>{Form.useWatch('bio', form)}</Paragraph>
                </Flex>

                <Divider size="small" />

                <Flex justify="space-between">
                    <Paragraph styles={{ root: { fontSize: "1rem" }}} type="secondary">Terms and condition:</Paragraph> <br />
                    <Paragraph styles={{ root: { fontSize: "1rem" }}}>
                        {Form.useWatch('TAC', form) ? "Accepted" : "Not Accepted"}
                    </Paragraph>
                </Flex>
            </Space.Compact>
            </>
        </Modal>

        <Card
        style={{
            width: "30vw",
            maxWidth: "600px",
            maxHeight: "90vh",
            overflow: "auto"
        }}
        >
            <Flex vertical>
                <Title
                level={4}
                style={{ margin: 0 }}>
                    <Mail size={16} /> Registration Form
                </Title>

                <Paragraph
                type="secondary"
                style={{ fontWeight: 600 }}
                >Field marked with * are required
                </Paragraph>
            </Flex>

            <Form
            size="small"
            form={form}
            onFinish={handleSubmit}
            styles={{
                label: {
                    fontWeight: "600",
                    fontSize: "0.8rem",
                }
            }}
            layout="vertical"
            >
                <Form.Item
                label="Full Name"
                name="full_name"
                required
                rules={[
                    {
                        required: true, message: "Full name is required"
                    },
                    {
                        min: 3, message: "Full name must atleast contain 3 characters"
                    }
                ]}
                >
                    <Input 
                    placeholder="Enter your full name" 
                    styles={{
                        input: {
                            padding: "0.6rem 0.4rem 0.6rem 0.4rem"
                        }
                    }}
                    />
                </Form.Item>

                <Form.Item
                label="Email"
                name="email"
                required
                rules={[
                    {
                        required: true, message: "Email is required"
                    },
                    {
                        type: "email", message: "Please enter a valid email"
                    }
                ]}
                >
                    <Input 
                    type="email" 
                    placeholder="name@example.com" 
                    styles={{
                        input: {
                            padding: "0.6rem 0.4rem 0.6rem 0.4rem"
                        }
                    }}
                    />
                </Form.Item>

                <Form.Item
                label="Phone Number"
                name="phone_number"
                required
                rules={[
                    {
                        required: true, message: "Phone number is required"
                    },
                    {
                        validator: (_, value) => {
                            if(isNaN(value)) {
                                return Promise.reject("Please enter a valid phone number")
                            }
                            return Promise.resolve()
                        }
                    },
                    {
                        min: 10, message: "Phone number must atleast contain 10 numbers digit"
                    }
                ]}
                >
                    <Input
                    placeholder="+62 818 8989 8484" 
                    styles={{
                        input: {
                            padding: "0.6rem 0.4rem 0.6rem 0.4rem"
                        }
                    }}
                    />
                </Form.Item>

                <Form.Item
                label="Gender"
                name="gender"
                required
                rules={[
                    {
                        required: true, message: "Please select a gender"
                    }
                ]}
                >
                    <Radio.Group>
                        <Radio value="Male">Male</Radio>
                        <Radio value="Female">Female</Radio>
                        <Radio value="anonym">Prefer not to say</Radio>
                    </Radio.Group>
                </Form.Item>

                <Form.Item
                label="Date Of Birth"
                name="DOB"
                required
                rules={[
                    {
                        required: true, message: "Date of birth is required"
                    }
                ]}
                >
                    <DatePicker
                    placeholder="yyyy/mm/dd"
                    styles={{
                        root: {
                            minWidth: "100%"
                        },
                        input: {
                            padding: "0.6rem 0.4rem 0.6rem 0.4rem"
                        }
                    }}
                    />
                </Form.Item>

                <Form.Item
                label="Occupation"
                name="occupation"
                required
                rules={[
                    {
                        required: true, message: "Occupation is required"
                    }
                ]}
                >
                    <Input
                    placeholder="e.g Architect"
                    styles={{
                        input: {
                            padding: "0.6rem 0.4rem 0.6rem 0.4rem"
                        }
                    }}
                    />
                </Form.Item>

                <Form.Item
                label="Bio"
                name="bio"
                >
                    <Input.TextArea
                    showCount
                    maxLength={600}
                    styles={{
                        textarea: {
                            padding: "0.6rem 0.4rem 0.6rem 0.4rem"
                        }
                    }}
                    />
                </Form.Item>

                <Form.Item
                name="TAC"
                valuePropName="checked"
                required
                rules={[   
                    {
                        validator: (_, value) => 
                            value ? Promise.resolve() 
                            : Promise.reject(new Error("Terms and condition must be agreed"))
                    }
                ]}
                >
                    <Checkbox>I agree to terms and condition</Checkbox>
                </Form.Item>

                <Flex justify="end" gap={12}>
                    <Button
                    styles={{
                        root: {
                            padding: "1.2rem",
                            fontWeight: "600"
                        }
                    }}
                    onClick={() => {
                        form.resetFields()
                        message.info("Form successfully reseted")
                    }}
                    >
                        <RotateCcw size={16} /> Reset
                    </Button>

                    <Button
                    type="primary"
                    htmlType="submit"
                    styles={{
                        root: {
                            padding: "1.2rem",
                            fontWeight: "600"
                        }
                    }}
                    >
                        <Send size={16} /> Submit
                    </Button>
                </Flex>
            </Form>
        </Card>
        </>
    )
}

export default UserProfileForm