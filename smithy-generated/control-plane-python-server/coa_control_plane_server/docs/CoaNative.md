# CoaNative


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**coa_native** | [**CoaNativeImportReport**](CoaNativeImportReport.md) |  | 

## Example

```python
from coa_control_plane_server.models.coa_native import CoaNative

# TODO update the JSON string below
json = "{}"
# create an instance of CoaNative from a JSON string
coa_native_instance = CoaNative.from_json(json)
# print the JSON string representation of the object
print(CoaNative.to_json())

# convert the object into a dict
coa_native_dict = coa_native_instance.to_dict()
# create an instance of CoaNative from a dict
coa_native_from_dict = CoaNative.from_dict(coa_native_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


