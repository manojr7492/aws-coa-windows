# InterchangeCarriedItem

Another vendor's extension carried on an object.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**object** | **str** | The object the extension is on, for example &#x60;dataset:orders&#x60;. | 
**vendor_name** | **str** | The extension&#39;s vendor, as written in the file. | 

## Example

```python
from coa_control_plane_server.models.interchange_carried_item import InterchangeCarriedItem

# TODO update the JSON string below
json = "{}"
# create an instance of InterchangeCarriedItem from a JSON string
interchange_carried_item_instance = InterchangeCarriedItem.from_json(json)
# print the JSON string representation of the object
print(InterchangeCarriedItem.to_json())

# convert the object into a dict
interchange_carried_item_dict = interchange_carried_item_instance.to_dict()
# create an instance of InterchangeCarriedItem from a dict
interchange_carried_item_from_dict = InterchangeCarriedItem.from_dict(interchange_carried_item_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


