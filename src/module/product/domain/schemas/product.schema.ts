import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export const productModelName = 'Product';

@Schema({ timestamps: true })
export class ProductDocument extends Document {
  @Prop({ type: String, required: true, index: true })
  productId: string;

  @Prop({ type: String, required: true })
  name: string;

  @Prop({ type: String, required: false })
  description: string;

  @Prop({ type: Number, required: false })
  price: number;

  @Prop({ type: Boolean, required: false, default: true })
  active: boolean;
}

export const ProductSchema = SchemaFactory.createForClass(ProductDocument);
