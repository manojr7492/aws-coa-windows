# ValidationLoss

One item an import would not store.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**object** | **str** | The item, for example &#x60;metric:gross_profit&#x60; or &#x60;field:orders.is_large&#x60;. | 
**path** | **str** | Where in the item, for example &#x60;expression&#x60;; empty for the whole item. | 
**reason** | **str** | Why, for example &#x60;metric_not_stored&#x60; or &#x60;computed_field&#x60;. | 
**message** | **str** | The refusal the item is given on its own. | 

## Example

```python
from coa_control_plane_server.models.validation_loss import ValidationLoss

# TODO update the JSON string below
json = "{}"
# create an instance of ValidationLoss from a JSON string
validation_loss_instance = ValidationLoss.from_json(json)
# print the JSON string representation of the object
print(ValidationLoss.to_json())

# convert the object into a dict
validation_loss_dict = validation_loss_instance.to_dict()
# create an instance of ValidationLoss from a dict
validation_loss_from_dict = ValidationLoss.from_dict(validation_loss_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


