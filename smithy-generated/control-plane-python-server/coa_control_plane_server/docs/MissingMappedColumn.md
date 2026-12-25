# MissingMappedColumn

A column that an ontology mapping reads and the approved source catalog does not have.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**table** | **str** | The table: the mapping&#39;s &#x60;rr:tableName&#x60;, without its SQL quotes. | 
**column** | **str** | The column, without its SQL quotes. | 
**iris** | **List[str]** | IRIs of the classes and properties whose maps read the column, sorted. | 

## Example

```python
from coa_control_plane_server.models.missing_mapped_column import MissingMappedColumn

# TODO update the JSON string below
json = "{}"
# create an instance of MissingMappedColumn from a JSON string
missing_mapped_column_instance = MissingMappedColumn.from_json(json)
# print the JSON string representation of the object
print(MissingMappedColumn.to_json())

# convert the object into a dict
missing_mapped_column_dict = missing_mapped_column_instance.to_dict()
# create an instance of MissingMappedColumn from a dict
missing_mapped_column_from_dict = MissingMappedColumn.from_dict(missing_mapped_column_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


