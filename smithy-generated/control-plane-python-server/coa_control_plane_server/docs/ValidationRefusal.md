# ValidationRefusal

One error of a refused file.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**path** | **str** | The RFC 6901 JSON pointer of the offending element in the file, for example &#x60;/metrics/1/fragment&#x60;. | 
**code** | **str** | The typed refusal code, for example &#x60;schema_validation&#x60; or &#x60;duplicate_name&#x60;. | 
**message** | **str** | The error, prefixed with its record and field, for example &#x60;metrics[1].sourceTable: ...&#x60;. | 

## Example

```python
from coa_control_plane_server.models.validation_refusal import ValidationRefusal

# TODO update the JSON string below
json = "{}"
# create an instance of ValidationRefusal from a JSON string
validation_refusal_instance = ValidationRefusal.from_json(json)
# print the JSON string representation of the object
print(ValidationRefusal.to_json())

# convert the object into a dict
validation_refusal_dict = validation_refusal_instance.to_dict()
# create an instance of ValidationRefusal from a dict
validation_refusal_from_dict = ValidationRefusal.from_dict(validation_refusal_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


