import { type AnyAttribute, type Client, type Doc } from '@hcengineering/core'

/**
 * @public
 */
export interface KeyedAttribute {
  key: string
  attr: AnyAttribute
}

export interface AttributeReadonlyGuardArgs {
  attribute: AnyAttribute
  attributeKey: string
  object: Doc | Record<string, any>
}

export type AttributeReadonlyGuard = (args: AttributeReadonlyGuardArgs) => boolean

export { updateAttribute } from '@hcengineering/core'

export function getAttribute (client: Client, object: any, key: KeyedAttribute): any {
  // Check if attr is mixin and return its value
  if (client.getHierarchy().isMixin(key.attr.attributeOf)) {
    return (client.getHierarchy().as(object, key.attr.attributeOf) as any)[key.key]
  } else {
    return object[key.key]
  }
}
